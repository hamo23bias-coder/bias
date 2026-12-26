import { Router, type IRouter } from "express";
import { db, projectRequestsTable } from "@workspace/db";
import {
  ProjectRequestSubmitBody,
  SubmitProjectRequestResponse,
  type ProjectRequestSubmitValidatedInput,
} from "@workspace/api-zod";
import { sendProjectRequestConfirmation, notifyAdminNewLead } from "../lib/email";
import { projectRequestRateLimiter } from "../middlewares/rateLimit";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

const EMAIL_AWAIT_TIMEOUT_MS = 6_000;

type SubmitProjectRequestInput = ProjectRequestSubmitValidatedInput;

async function dispatchProjectEmails(
  leadId: number,
  name: string,
  email: string,
  projectType: string,
): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      Promise.allSettled([
        sendProjectRequestConfirmation(email, name, projectType),
        notifyAdminNewLead(leadId, name, email, projectType),
      ]),
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, EMAIL_AWAIT_TIMEOUT_MS);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

router.post(
  "/project-requests",
  projectRequestRateLimiter,
  validateRequest({ body: ProjectRequestSubmitBody }),
  async (req, res): Promise<void> => {
    const { body } = getValidated<SubmitProjectRequestInput>(res);

    const [record] = await db
      .insert(projectRequestsTable)
      .values({
        name: body.name,
        email: body.email,
        projectType: body.projectType,
        industry: body.industry,
        budget: body.budget ?? null,
        goal: body.goal,
        phone: body.phone ?? null,
      })
      .returning();

    req.log.info({ id: record.id, projectType: record.projectType }, "Project request submitted");

    // Await emails (bounded by timeout) so serverless runtimes do not freeze before delivery
    await dispatchProjectEmails(record.id, record.name, record.email, record.projectType);

    res.status(201).json(SubmitProjectRequestResponse.parse(record));
  },
);

export default router;
