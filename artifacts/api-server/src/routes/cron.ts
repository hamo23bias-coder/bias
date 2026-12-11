import { createHash, timingSafeEqual } from "node:crypto";
import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { runFollowUpEmailJob } from "../lib/cron";

const router: IRouter = Router();

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function verifyCronSecret(req: Request, res: Response, next: NextFunction): void {
  const expectedSecret = process.env.CRON_SECRET?.trim();
  if (!expectedSecret) {
    res.status(503).json({ error: "Cron endpoint is not configured" });
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const providedSecret = authHeader.slice(7).trim();
  if (!providedSecret) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const expectedDigest = sha256(expectedSecret);
  const providedDigest = sha256(providedSecret);

  if (!timingSafeEqual(expectedDigest, providedDigest)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
}

async function handleFollowUpCron(_req: Request, res: Response): Promise<void> {
  const result = await runFollowUpEmailJob();
  res.json({ ok: true, ...result });
}

router.get("/cron/follow-up", verifyCronSecret, handleFollowUpCron);
router.post("/cron/follow-up", verifyCronSecret, handleFollowUpCron);

export default router;
