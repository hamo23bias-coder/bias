import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { ZodTypeAny, ZodIssue } from "@workspace/api-zod";

export interface ValidationSchemas<
  TBody extends ZodTypeAny = ZodTypeAny,
  TQuery extends ZodTypeAny = ZodTypeAny,
  TParams extends ZodTypeAny = ZodTypeAny,
> {
  body?: TBody;
  query?: TQuery;
  params?: TParams;
}

export interface ValidatedContainer<
  TBody = unknown,
  TQuery = unknown,
  TParams = unknown,
> {
  body: TBody;
  query: TQuery;
  params: TParams;
}

interface ValidationErrorDetail {
  field: string;
  message: string;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function formatZodIssues(issues: ZodIssue[]): ValidationErrorDetail[] {
  return issues.slice(0, 10).map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : "request",
    message: issue.message,
  }));
}

export function validateRequest<
  TBody extends ZodTypeAny = ZodTypeAny,
  TQuery extends ZodTypeAny = ZodTypeAny,
  TParams extends ZodTypeAny = ZodTypeAny,
>(schemas: ValidationSchemas<TBody, TQuery, TParams>): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const existing = isPlainObject(res.locals.validated)
      ? (res.locals.validated as Record<string, unknown>)
      : {};
    const validated: Record<string, unknown> = { ...existing };

    if (schemas.params) {
      if (!isPlainObject(req.params)) {
        res.status(400).json({ error: "Invalid request parameters" });
        return;
      }
      const parsedParams = schemas.params.safeParse(req.params);
      if (!parsedParams.success) {
        res.status(400).json({
          error: "Invalid request data",
          details: formatZodIssues(parsedParams.error.issues),
        });
        return;
      }
      validated.params = parsedParams.data;
    }

    if (schemas.query) {
      if (!isPlainObject(req.query)) {
        res.status(400).json({ error: "Invalid query parameters" });
        return;
      }
      const parsedQuery = schemas.query.safeParse(req.query);
      if (!parsedQuery.success) {
        res.status(400).json({
          error: "Invalid request data",
          details: formatZodIssues(parsedQuery.error.issues),
        });
        return;
      }
      validated.query = parsedQuery.data;
    }

    if (schemas.body) {
      if (!isPlainObject(req.body)) {
        res.status(400).json({
          error: "Invalid request data",
          details: [
            {
              field: "body",
              message: "Request body must be a JSON object",
            },
          ],
        });
        return;
      }
      const parsedBody = schemas.body.safeParse(req.body);
      if (!parsedBody.success) {
        res.status(400).json({
          error: "Invalid request data",
          details: formatZodIssues(parsedBody.error.issues),
        });
        return;
      }
      validated.body = parsedBody.data;
    }

    res.locals.validated = validated;
    next();
  };
}

export function getValidated<
  TBody = unknown,
  TQuery = unknown,
  TParams = unknown,
>(res: Response): ValidatedContainer<TBody, TQuery, TParams> {
  return (res.locals.validated ?? {}) as ValidatedContainer<
    TBody,
    TQuery,
    TParams
  >;
}
