import { Router, type IRouter } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq, desc, and, ne } from "drizzle-orm";
import {
  BlogPostParams,
  BlogIdParams,
  CreateBlogPostBody,
  UpdateBlogPostBody,
  type BlogPostParamsValidatedInput,
  type BlogIdParamsValidatedInput,
  type CreateBlogPostValidatedInput,
  type UpdateBlogPostValidatedInput,
} from "@workspace/api-zod";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

function isUniqueViolation(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const record = err as { code?: unknown; cause?: { code?: unknown } };
  return record.code === "23505" || record.cause?.code === "23505";
}

// GET /api/blog — published posts only
router.get("/blog", async (_req, res): Promise<void> => {
  const posts = await db
    .select()
    .from(blogPostsTable)
    .where(eq(blogPostsTable.published, true))
    .orderBy(desc(blogPostsTable.publishedAt));
  res.json(posts);
});

// GET /api/blog/:slug
router.get(
  "/blog/:slug",
  validateRequest({ params: BlogPostParams }),
  async (_req, res): Promise<void> => {
    const {
      params: { slug },
    } = getValidated<never, never, BlogPostParamsValidatedInput>(res);

    const [post] = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, slug));

    if (!post || !post.published) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(post);
  },
);

// GET /api/admin/blog — all posts (admin)
router.get("/admin/blog", requireAuth, requireAdmin, async (_req: AuthRequest, res): Promise<void> => {
  const posts = await db
    .select()
    .from(blogPostsTable)
    .orderBy(desc(blogPostsTable.createdAt));
  res.json(posts);
});

// POST /api/admin/blog
router.post(
  "/admin/blog",
  requireAuth,
  requireAdmin,
  validateRequest({ body: CreateBlogPostBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      body: { title, slug, excerpt, content, coverImageUrl, author, tags, published },
    } = getValidated<CreateBlogPostValidatedInput>(res);

    const [existingSlug] = await db
      .select({ id: blogPostsTable.id })
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, slug));

    if (existingSlug) {
      res.status(409).json({ error: "A blog post with this slug already exists" });
      return;
    }

    try {
      const [post] = await db
        .insert(blogPostsTable)
        .values({
          title,
          slug,
          excerpt,
          content,
          coverImageUrl: coverImageUrl ?? null,
          author,
          tags,
          published,
          publishedAt: published ? new Date() : null,
        })
        .returning();

      req.log.info({ id: post.id }, "Blog post created");
      res.status(201).json(post);
    } catch (err) {
      if (isUniqueViolation(err)) {
        res.status(409).json({ error: "A blog post with this slug already exists" });
        return;
      }
      throw err;
    }
  },
);

// PUT /api/admin/blog/:id
router.put(
  "/admin/blog/:id",
  requireAuth,
  requireAdmin,
  validateRequest({ params: BlogIdParams, body: UpdateBlogPostBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
      body: { title, slug, excerpt, content, coverImageUrl, author, tags, published },
    } = getValidated<UpdateBlogPostValidatedInput, never, BlogIdParamsValidatedInput>(res);

    // Fetch existing to preserve publishedAt if already set
    const [existing] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, id));
    if (!existing) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    if (slug !== existing.slug) {
      const [conflicting] = await db
        .select({ id: blogPostsTable.id })
        .from(blogPostsTable)
        .where(and(eq(blogPostsTable.slug, slug), ne(blogPostsTable.id, id)));

      if (conflicting) {
        res.status(409).json({ error: "A blog post with this slug already exists" });
        return;
      }
    }

    const publishedAt = published && !existing.publishedAt ? new Date() : existing.publishedAt;

    try {
      const [updated] = await db
        .update(blogPostsTable)
        .set({
          title,
          slug,
          excerpt,
          content,
          coverImageUrl: coverImageUrl ?? null,
          author,
          tags,
          published,
          publishedAt,
        })
        .where(eq(blogPostsTable.id, id))
        .returning();

      req.log.info({ id }, "Blog post updated");
      res.json(updated);
    } catch (err) {
      if (isUniqueViolation(err)) {
        res.status(409).json({ error: "A blog post with this slug already exists" });
        return;
      }
      throw err;
    }
  },
);

// DELETE /api/admin/blog/:id
router.delete(
  "/admin/blog/:id",
  requireAuth,
  requireAdmin,
  validateRequest({ params: BlogIdParams }),
  async (_req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
    } = getValidated<never, never, BlogIdParamsValidatedInput>(res);

    const [deleted] = await db
      .delete(blogPostsTable)
      .where(eq(blogPostsTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.sendStatus(204);
  },
);

export default router;
