import type { Request, Response, NextFunction } from "express";
import { ADMIN_COOKIE_NAME } from "../lib/jwt";
import { getAllowedOrigins, normalizeOrigin } from "../lib/origins";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/**
 * Defense-in-depth CSRF protection complementing SameSite=Strict cookies and CORS.
 * Enforces Fetch Metadata (Sec-Fetch-Site) and Origin/Referer allowlisting on
 * state-changing browser requests, especially cookie-authenticated admin/auth routes.
 */
export function csrfOriginCheck(req: Request, res: Response, next: NextFunction): void {
  if (SAFE_METHODS.has(req.method.toUpperCase())) {
    next();
    return;
  }

  // Non-browser token-authenticated cron endpoint bypasses browser Origin rules
  if (req.path.startsWith("/cron/")) {
    next();
    return;
  }

  const hasAdminCookie =
    typeof req.cookies?.[ADMIN_COOKIE_NAME] === "string" &&
    req.cookies[ADMIN_COOKIE_NAME].trim().length > 0;
  const isAuthOrAdminRoute =
    req.path.startsWith("/auth/") || req.path.startsWith("/admin/");

  const fetchSiteHeader = req.headers["sec-fetch-site"];
  const secFetchSite =
    typeof fetchSiteHeader === "string" ? fetchSiteHeader.trim().toLowerCase() : "";

  if (secFetchSite === "cross-site") {
    res.status(403).json({ error: "Cross-site request blocked" });
    return;
  }

  const rawOrigin = typeof req.headers.origin === "string" ? req.headers.origin : undefined;
  const rawReferer = typeof req.headers.referer === "string" ? req.headers.referer : undefined;
  const origin = normalizeOrigin(rawOrigin);
  const refererOrigin = normalizeOrigin(rawReferer);
  const allowedOrigins = getAllowedOrigins();

  // If browser sends an Origin header, it must be explicitly allowlisted
  if (rawOrigin !== undefined) {
    if (!origin || !allowedOrigins.has(origin)) {
      res.status(403).json({ error: "Forbidden request origin" });
      return;
    }
    next();
    return;
  }

  // Fallback check on Referer when Origin is absent
  if (rawReferer !== undefined) {
    if (!refererOrigin || !allowedOrigins.has(refererOrigin)) {
      res.status(403).json({ error: "Forbidden request referer" });
      return;
    }
    next();
    return;
  }

  // Reject ambiguous cookie-authenticated mutations missing Origin/Referer unless same-origin Fetch Metadata is present
  if ((hasAdminCookie || isAuthOrAdminRoute) && secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    res.status(403).json({ error: "CSRF validation failed" });
    return;
  }

  next();
}
