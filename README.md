# Bias.tech Platform

Bilingual (Arabic / English) full-stack web platform for **Bias.tech** — showcasing AI systems, data analytics, web & mobile engineering, **Bias Marketing** digital growth services, an interactive **Bias AI Assistant** (Google Gemini), and an authenticated **Admin Dashboard**.

> **منصة Bias.tech** — منصة تقنية متكاملة ثنائية اللغة (عربي / إنجليزي) تضم الموقع التعريفي، خدمات التسويق الرقمي (`Bias Marketing`)، المساعد الذكي (`Bias AI Assistant`)، استوديو الذكاء الاصطناعي، ولوحة التحكم الإدارية.

---

## Architecture / بنية المشروع

This repository is a `pnpm` workspaces TypeScript monorepo deployed as a unified application on **Vercel** (frontend SPA + Express 5 serverless API + daily Cron job) backed by **Supabase PostgreSQL**.

```text
bias/
├── api/
│   └── index.mjs                  # Vercel serverless function entrypoint
├── artifacts/
│   ├── api-server/                # Express 5 API server, auth, AI, email, cron
│   └── bias-website/              # React 19 + Vite 7 + Tailwind v4 SPA
├── lib/
│   ├── api-spec/                  # OpenAPI 3 specification & Orval codegen config
│   ├── api-client-react/          # Generated React Query API client
│   ├── api-zod/                   # Generated Zod validation schemas
│   └── db/                        # Drizzle ORM schemas, PostgreSQL pool & dev mock store
├── .github/workflows/ci.yml       # Typecheck & build CI on PRs / pushes
├── scripts/                       # Local workspace helper scripts
├── vercel.json                    # Vercel routing, CSP & security headers, Cron schedule
└── pnpm-workspace.yaml            # Workspace definition & supply-chain release delay
```

---

## Tech Stack / التقنيات المستخدمة

- **Frontend:** React 19, Vite 7, Tailwind CSS v4, Radix UI (shadcn/ui), Framer Motion, TanStack Query, Wouter, Recharts, Zod
- **Backend:** Express 5, TypeScript 5.9, esbuild, Pino, JWT (`HttpOnly; Secure; SameSite=Strict` cookies), `bcryptjs`, Nodemailer, `node-cron`, `express-rate-limit`
- **AI Integrations:** Google Gemini (`@google/genai`) for Bias AI Assistant & Admin BI Insights; OpenAI Chat Completions API for Bias AI Studio
- **Database:** Supabase PostgreSQL with Drizzle ORM (strict fail-fast in production; ephemeral mock store only in local dev when `DATABASE_URL` is unset)
- **CI / Hosting:** GitHub Actions (typecheck + build) & Vercel (unified SPA + `/api/*` + daily `/api/cron/follow-up`)

---

## Security Highlights / أبرز معايير الأمان

- **Fail-fast production config:** `NODE_ENV=production` strictly requires `JWT_SECRET` and `DATABASE_URL` / `SUPABASE_DATABASE_URL` on any host (not only Vercel).
- **HttpOnly session cookies:** Admin authentication uses `HttpOnly; SameSite=Strict; Secure` cookies (24h TTL) instead of `localStorage`.
- **CSP & Security Headers:** Configured globally in `vercel.json` for frontend pages and static assets as well as in Express middleware for `/api/*`.
- **Secret redaction & safe logging:** `GEMINI_API_KEY`, `Authorization`, and `Cookie` headers are redacted from logs; lead emails are omitted from general request logs.
- **Supply-chain defense:** `minimumReleaseAge: 1440` enforced in `pnpm-workspace.yaml`.
- **Cron & email hardening:** Timing-safe secret verification (`timingSafeEqual`), PostgreSQL advisory lock (`pg_try_advisory_lock`), HTML escaping in email templates, and bounded async awaiting for serverless reliability.

---

## Getting Started / التشغيل المحلي

### Prerequisites
- Node.js `>= 20`
- `pnpm` `10.28.0` (via `corepack enable`)

### Installation
```bash
pnpm install --frozen-lockfile
```

### Environment Variables
Copy `.env.example` to `.env` and fill in your values (never commit `.env`):
```bash
cp .env.example .env
```

Key variables:
| Variable | Required in Prod | Description |
|---|---|---|
| `SUPABASE_DATABASE_URL` / `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret for signing admin JWT session cookies |
| `GEMINI_API_KEY` | For AI Assistant / BI | Google Gemini API key |
| `OPENAI_API_KEY` | For AI Studio | OpenAI API key (demo mode never charges key quota) |
| `CRON_SECRET` | Yes (for Cron) | Bearer secret protecting `/api/cron/follow-up` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `CONTACT_EMAIL`, `SUPPORT_EMAIL` | Optional | Hostinger SMTP settings (`smtp.hostinger.com:465`, SSL) for lead confirmations, notifications & follow-ups |
| `ADMIN_EMAIL`, `ADMIN_DEFAULT_PASSWORD` | Initial seed | Seeds the first admin account if table is empty |
| `CORS_ORIGINS` | Optional | Additional comma-separated allowed origins |

### Development & Verification
```bash
# Start full-stack local dev server (API + Vite middleware on port 3000)
pnpm dev

# Push Drizzle schema changes to PostgreSQL
pnpm --filter @workspace/db run push

# Typecheck the entire monorepo
pnpm run typecheck

# Build API server and frontend SPA
pnpm run build
```

---

## Branching Workflow / نظام الفروع

- `main`: Production branch (deployed to Vercel).
- `ai-studio-test`: Active development & preview branch (review changes on Vercel Preview before opening a PR to `main`).
- All Pull Requests run `.github/workflows/ci.yml` (`typecheck` + API & website builds).

---

## License

Licensed under the [MIT License](./LICENSE).
