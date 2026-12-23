import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { securityHeaders } from "./middlewares/securityHeaders";

const app: Express = express();

app.disable("x-powered-by");

// Vercel and reverse proxies sit 1 hop in front of Express
app.set("trust proxy", 1);

app.use("/api", securityHeaders);

app.use(
  "/api",
  pinoHttp({
    logger,
    customLogLevel(_req, res, err) {
      if (err || res.statusCode >= 500) {
        return res.statusCode === 503 && !err ? "warn" : "error";
      }
      if (res.statusCode >= 400) {
        return "warn";
      }
      return "info";
    },
    customErrorMessage(_req, res, err) {
      if (res.statusCode === 503 && !err) {
        return "service temporarily unavailable";
      }
      return err ? `request failed: ${err.message}` : "request failed";
    },
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
const PRODUCTION_ORIGINS = [
  "https://wbias.com",
  "https://www.wbias.com",
  "https://bias-api-server.vercel.app",
];
const DEV_LOCALHOST_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:4173",
  "http://localhost:5173",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:4173",
  "http://127.0.0.1:5173",
];

function getAllowedOrigins(): Set<string> {
  const allowed = new Set<string>(PRODUCTION_ORIGINS);

  if (process.env.NODE_ENV !== "production") {
    for (const origin of DEV_LOCALHOST_ORIGINS) {
      allowed.add(origin);
    }
  }

  for (const vercelHost of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    const host = vercelHost?.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
    if (host) {
      allowed.add(`https://${host}`);
    }
  }

  const extraOrigins = (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  for (const origin of extraOrigins) {
    allowed.add(origin);
  }

  return allowed;
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, false);
        return;
      }
      const allowedOrigins = getAllowedOrigins();
      callback(null, allowedOrigins.has(origin));
    },
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/api", router);

// JSON 404 handler scoped strictly to /api so Vite SPA fallback in dev-aistudio.ts keeps working
app.use("/api", (_req: Request, res: Response): void => {
  res.status(404).json({ error: "API route not found" });
});

interface HttpErrorLike {
  status?: number;
  statusCode?: number;
  type?: string;
}

app.use(
  (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    if (res.headersSent) {
      next(err);
      return;
    }

    const httpErr =
      err && typeof err === "object" ? (err as HttpErrorLike) : {};

    if (
      httpErr.type === "entity.parse.failed" ||
      (err instanceof SyntaxError && (httpErr.status === 400 || httpErr.statusCode === 400))
    ) {
      res.status(400).json({ error: "Invalid JSON payload" });
      return;
    }

    if (
      httpErr.type === "entity.too.large" ||
      httpErr.status === 413 ||
      httpErr.statusCode === 413
    ) {
      res.status(413).json({ error: "Request payload too large" });
      return;
    }

    const status =
      typeof httpErr.status === "number" && httpErr.status >= 400 && httpErr.status < 600
        ? httpErr.status
        : typeof httpErr.statusCode === "number" && httpErr.statusCode >= 400 && httpErr.statusCode < 600
          ? httpErr.statusCode
          : 500;

    const log = req.log ?? logger;
    log.error(
      {
        method: req.method,
        url: req.url?.split("?")[0],
        status,
        errName: err instanceof Error ? err.name : typeof err,
        ...(process.env.NODE_ENV !== "production" && err instanceof Error
          ? { errMessage: err.message }
          : {}),
      },
      "Unhandled request error",
    );

    if (status >= 500) {
      res.status(500).json({ error: "Internal server error" });
      return;
    }

    res.status(status).json({ error: "Bad request" });
  },
);

export default app;
