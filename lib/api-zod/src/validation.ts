import { z, type ZodTypeAny, type ZodIssue } from "zod";

export { z, type ZodTypeAny, type ZodIssue };

const INT32_MAX = 2_147_483_647;
const SLUG_REGEX = /^[a-zA-Z0-9]+(?:[-_][a-zA-Z0-9]+)*$/;
const NO_CRLF_REGEX = /^[^\r\n\u0000]*$/;
const STRICT_EMAIL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

function getUtf8ByteLength(value: string): number {
  let bytes = 0;
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x7f) bytes += 1;
    else if (code <= 0x7ff) bytes += 2;
    else if (code >= 0xd800 && code <= 0xdbff) {
      bytes += 4;
      i += 1;
    } else bytes += 3;
  }
  return bytes;
}

export const singleLineText = (field: string, maxLen: number) =>
  z
    .string()
    .trim()
    .min(1, `${field} is required`)
    .max(maxLen, `${field} must be at most ${maxLen} characters`)
    .regex(NO_CRLF_REGEX, `${field} must not contain line breaks or control characters`);

export const strictEmailSchema = z
  .string()
  .trim()
  .min(3, "email is required")
  .max(180, "email must be at most 180 characters")
  .regex(NO_CRLF_REGEX, "email must not contain line breaks or control characters")
  .refine(
    (v) => !/[\s<>",;()\\]/.test(v) && !v.includes("..") && STRICT_EMAIL_REGEX.test(v),
    "email must be a valid email address",
  );

export const AI_DEFAULT_MODEL = "gpt-4o-mini" as const;
export const ALLOWED_AI_MODELS = [AI_DEFAULT_MODEL] as const;

export const LEAD_STATUSES = ["new", "contacted", "closed"] as const;

export const positiveInt32IdSchema = z
  .string()
  .trim()
  .regex(/^[1-9]\d{0,9}$/, "id must be a positive integer")
  .transform((val) => Number(val))
  .refine(
    (num) => Number.isSafeInteger(num) && num >= 1 && num <= INT32_MAX,
    "id must be a positive 32-bit integer",
  );

export const slugSchema = z
  .string()
  .trim()
  .min(1, "slug is required")
  .max(160, "slug must be at most 160 characters")
  .regex(
    SLUG_REGEX,
    "slug may only contain letters, numbers, hyphens, and underscores",
  );

type UrlLikeConstructor = new (input: string) => {
  protocol: string;
  hostname: string;
};

export const httpUrlSchema = z
  .string()
  .trim()
  .min(1, "coverImageUrl must not be empty")
  .max(2048, "coverImageUrl must be at most 2048 characters")
  .refine((value) => {
    const UrlCtor = (globalThis as { URL?: UrlLikeConstructor }).URL;
    if (typeof UrlCtor === "function") {
      try {
        const parsed = new UrlCtor(value);
        return (
          (parsed.protocol === "http:" || parsed.protocol === "https:") &&
          parsed.hostname.length > 0
        );
      } catch {
        return false;
      }
    }
    return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value);
  }, "coverImageUrl must be a valid http or https URL");

// ── Blog ─────────────────────────────────────────────────────────────────────

const blogPostBodyBase = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "title is required")
      .max(200, "title must be at most 200 characters"),
    slug: slugSchema,
    excerpt: z
      .string()
      .trim()
      .max(1000, "excerpt must be at most 1000 characters")
      .optional()
      .default(""),
    content: z
      .string()
      .trim()
      .max(100_000, "content must be at most 100000 characters")
      .optional()
      .default(""),
    coverImageUrl: httpUrlSchema.nullable().optional(),
    author: z
      .string()
      .trim()
      .min(1, "author is required")
      .max(120, "author must be at most 120 characters"),
    tags: z
      .array(
        z
          .string()
          .trim()
          .min(1, "tag must not be empty")
          .max(60, "tag must be at most 60 characters"),
      )
      .max(20, "tags must have at most 20 items")
      .optional()
      .default([]),
    published: z.boolean().optional().default(false),
  })
  .strict();

export const CreateBlogPostBody = blogPostBodyBase;
export const UpdateBlogPostBody = blogPostBodyBase;

export const BlogPostParams = z
  .object({
    slug: slugSchema,
  })
  .strict();

export const BlogIdParams = z
  .object({
    id: positiveInt32IdSchema,
  })
  .strict();

// ── Admin Leads ──────────────────────────────────────────────────────────────

export const ListLeadsQueryParams = z
  .object({
    status: z.enum(LEAD_STATUSES).optional(),
  })
  .strict();

export const UpdateLeadStatusBody = z
  .object({
    status: z.enum(LEAD_STATUSES),
    notes: z
      .string()
      .trim()
      .max(2000, "notes must be at most 2000 characters")
      .nullable()
      .optional(),
  })
  .strict();

export const LeadIdParams = z
  .object({
    id: positiveInt32IdSchema,
  })
  .strict();

// ── Analytics ────────────────────────────────────────────────────────────────

export const TrackPageViewBody = z
  .object({
    path: z
      .string()
      .trim()
      .min(1, "path is required")
      .max(500, "path must be at most 500 characters"),
    referrer: z
      .string()
      .trim()
      .max(2048, "referrer must be at most 2048 characters")
      .nullable()
      .optional(),
    sessionId: z
      .string()
      .trim()
      .min(1, "sessionId must not be empty")
      .max(128, "sessionId must be at most 128 characters")
      .nullable()
      .optional(),
  })
  .strict();

export const GetAnalyticsQueryParams = z
  .object({
    days: z
      .union([
        z
          .string()
          .trim()
          .regex(/^\d{1,3}$/, "days must be an integer between 1 and 365")
          .transform((val) => Number(val)),
        z.number().int(),
      ])
      .refine((n) => Number.isInteger(n) && n >= 1 && n <= 365, {
        message: "days must be between 1 and 365",
      })
      .optional()
      .default(30),
  })
  .strict();

// ── AI Studio ────────────────────────────────────────────────────────────────

export const AiChatBody = z
  .object({
    message: z
      .string()
      .trim()
      .min(1, "message is required")
      .max(8000, "message must be at most 8000 characters"),
    apiKey: z
      .string()
      .min(1, "apiKey is required")
      .max(256, "apiKey must be at most 256 characters")
      .refine((val) => val.trim().length > 0, "apiKey is required"),
    model: z.enum(ALLOWED_AI_MODELS).optional().default(AI_DEFAULT_MODEL),
    systemPrompt: z
      .string()
      .trim()
      .max(4000, "systemPrompt must be at most 4000 characters")
      .nullable()
      .optional(),
  })
  .strict();

export const CreateApiKeyBody = z
  .object({
    clientName: z
      .string()
      .trim()
      .min(1, "clientName is required")
      .max(120, "clientName must be at most 120 characters"),
    usageLimit: z
      .number()
      .int("usageLimit must be an integer")
      .min(1, "usageLimit must be at least 1")
      .max(1_000_000, "usageLimit must be at most 1000000")
      .optional()
      .default(1000),
    notes: z
      .string()
      .trim()
      .max(1000, "notes must be at most 1000 characters")
      .nullable()
      .optional(),
  })
  .strict();

export const ApiKeyIdParams = z
  .object({
    id: positiveInt32IdSchema,
  })
  .strict();

// ── Project Requests (Public Lead Form) ──────────────────────────────────────

export const ProjectRequestSubmitBody = z
  .object({
    name: singleLineText("name", 120),
    email: strictEmailSchema,
    projectType: singleLineText("projectType", 120),
    industry: singleLineText("industry", 120),
    budget: z
      .string()
      .trim()
      .max(80, "budget must be at most 80 characters")
      .regex(NO_CRLF_REGEX, "budget must not contain line breaks")
      .nullable()
      .optional(),
    goal: z
      .string()
      .trim()
      .min(1, "goal is required")
      .max(3000, "goal must be at most 3000 characters")
      .refine((v) => !v.includes("\u0000"), "goal contains invalid characters"),
    phone: z
      .string()
      .trim()
      .max(40, "phone must be at most 40 characters")
      .regex(NO_CRLF_REGEX, "phone must not contain line breaks")
      .nullable()
      .optional(),
  })
  .strict();

// ── Authentication ───────────────────────────────────────────────────────────

export const AdminLoginValidatedBody = z
  .object({
    email: strictEmailSchema,
    password: z
      .string()
      .min(1, "password is required")
      .refine(
        (v) => getUtf8ByteLength(v) <= 72,
        "password must be at most 72 bytes",
      ),
  })
  .strict();

// ── Admin Portfolio ──────────────────────────────────────────────────────────

export const PortfolioIdParams = z
  .object({
    id: positiveInt32IdSchema,
  })
  .strict();

export const PortfolioItemValidatedBody = z
  .object({
    title: singleLineText("title", 200),
    description: z
      .string()
      .trim()
      .min(1, "description is required")
      .max(5000, "description must be at most 5000 characters")
      .refine((v) => !v.includes("\u0000"), "description contains invalid characters"),
    category: singleLineText("category", 80),
    tags: z
      .array(singleLineText("tag", 60))
      .max(20, "tags must have at most 20 items")
      .optional()
      .default([]),
    imageUrl: z
      .union([z.literal(""), httpUrlSchema])
      .optional()
      .default(""),
    featured: z.boolean().optional().default(false),
    clientName: z
      .string()
      .trim()
      .max(120, "clientName must be at most 120 characters")
      .regex(NO_CRLF_REGEX, "clientName must not contain line breaks")
      .nullable()
      .optional(),
    year: z
      .number()
      .int("year must be an integer")
      .min(2000, "year must be >= 2000")
      .max(2100, "year must be <= 2100")
      .nullable()
      .optional(),
  })
  .strict();

export type ProjectRequestSubmitValidatedInput = z.infer<typeof ProjectRequestSubmitBody>;
export type AdminLoginValidatedInput = z.infer<typeof AdminLoginValidatedBody>;
export type PortfolioIdParamsValidatedInput = z.infer<typeof PortfolioIdParams>;
export type PortfolioItemValidatedInput = z.infer<typeof PortfolioItemValidatedBody>;

export type CreateBlogPostValidatedInput = z.infer<typeof CreateBlogPostBody>;
export type UpdateBlogPostValidatedInput = z.infer<typeof UpdateBlogPostBody>;
export type BlogPostParamsValidatedInput = z.infer<typeof BlogPostParams>;
export type BlogIdParamsValidatedInput = z.infer<typeof BlogIdParams>;
export type ListLeadsQueryValidatedInput = z.infer<typeof ListLeadsQueryParams>;
export type UpdateLeadStatusValidatedInput = z.infer<typeof UpdateLeadStatusBody>;
export type LeadIdParamsValidatedInput = z.infer<typeof LeadIdParams>;
export type TrackPageViewValidatedInput = z.infer<typeof TrackPageViewBody>;
export type GetAnalyticsQueryValidatedInput = z.infer<typeof GetAnalyticsQueryParams>;
export type AiChatValidatedInput = z.infer<typeof AiChatBody>;
export type CreateApiKeyValidatedInput = z.infer<typeof CreateApiKeyBody>;
export type ApiKeyIdParamsValidatedInput = z.infer<typeof ApiKeyIdParams>;
