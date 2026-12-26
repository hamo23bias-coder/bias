import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { getAllowedOrigins } from "./lib/origins";
import { csrfOriginCheck } from "./middlewares/csrf";
import { adminRateLimiter } from "./middlewares/rateLimit";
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

// Defense-in-depth CSRF Origin/Fetch-Metadata verification on mutating requests
app.use("/api", csrfOriginCheck);

// General rate limit across all authenticated admin routes
app.use("/api/admin", adminRateLimiter);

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
