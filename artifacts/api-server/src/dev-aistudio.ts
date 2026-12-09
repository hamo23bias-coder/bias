import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import express, { type RequestHandler } from "express";
import app from "./app";
import { logger } from "./lib/logger";
import { startCronJobs } from "./lib/cron";
import { seedAdminUser } from "./lib/seed";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const websiteDir = path.resolve(__dirname, "../../bias-website");
const distPublicDir = path.resolve(websiteDir, "dist/public");
const distDir = fs.existsSync(distPublicDir)
  ? distPublicDir
  : path.resolve(websiteDir, "dist");

const rawPort = process.env["PORT"] ?? "3000";
const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

interface ViteDevServerLike {
  middlewares: RequestHandler;
}

async function loadViteCreateServer(): Promise<
  (config: Record<string, unknown>) => Promise<ViteDevServerLike>
> {
  const websiteRequire = createRequire(path.join(websiteDir, "package.json"));
  let viteSpec = "vite";
  try {
    viteSpec = pathToFileURL(websiteRequire.resolve("vite")).href;
  } catch {
    // Fall back to bare specifier if hoisted in workspace root
  }
  const viteMod = (await import(viteSpec)) as {
    createServer: (config: Record<string, unknown>) => Promise<ViteDevServerLike>;
  };
  return viteMod.createServer;
}

function setupFrontend() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd && fs.existsSync(path.join(websiteDir, "index.html"))) {
    const vitePromise = loadViteCreateServer()
      .then((createViteServer) =>
        createViteServer({
          configFile: path.join(websiteDir, "vite.config.ts"),
          root: websiteDir,
          server: {
            middlewareMode: true,
            hmr: false,
            ws: false,
          },
          appType: "spa",
        }),
      )
      .then((vite) => {
        logger.info({ websiteDir }, "Mounted Vite dev middleware for bias-website");
        return vite;
      });

    vitePromise.catch((err) => {
      logger.error({ err }, "Failed to initialize Vite dev middleware");
    });

    app.use(async (req, res, next) => {
      if (req.path.startsWith("/api")) {
        return next();
      }
      try {
        const vite = await vitePromise;
        return vite.middlewares(req, res, next);
      } catch (err) {
        return next(err);
      }
    });
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get("*splat", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
    logger.info({ distDir }, "Serving static frontend from dist");
  }
}

async function start() {
  setupFrontend();

  app.listen(port, "0.0.0.0", async (err?: Error) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }

    logger.info({ port }, "AI Studio dev server listening on 0.0.0.0");

    try {
      await seedAdminUser();
      startCronJobs();
    } catch (startupErr) {
      logger.error({ err: startupErr }, "Startup initialization warning");
    }
  });
}

start().catch((err) => {
  logger.error({ err }, "Failed to start AI Studio dev server");
  process.exit(1);
});
