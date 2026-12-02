/**
 * Content collections.
 *
 * - `todos`: project TODO items, one markdown file per item in
 *   `docs/todo/<category>/`. The folder is the category. Only rendered by the
 *   dev-only `/todos` page. `docs/` is gitignored, so on a machine without it
 *   the collection is simply empty. Format and ranks: `docs/todo/README.md`.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const todoPriorities = ["urgent", "high", "medium", "low", "minor"] as const;
export const todoStatuses = [
  "draft",
  "pending",
  "in-progress",
  "blocked",
  "completed",
  "dropped",
] as const;

const todos = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!README.md"], base: "./docs/todo" }),
  schema: z.object({
    title: z.string(),
    priority: z.enum(todoPriorities),
    status: z.enum(todoStatuses),
    /** Code files and folders the item touches. */
    files: z.array(z.string()).default([]),
    /** Related docs. */
    refs: z.array(z.string()).default([]),
    created: z.coerce.date().optional(),
  }),
});

export const collections = { todos };
