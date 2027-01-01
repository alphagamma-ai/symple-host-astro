// One hash over every published article's path and markdown. The AI Co-Host reads this small file every few
// minutes and re-reads the guides when it changes. A styling-only deploy gives the same version.
// The markdown files are sorted by path, and scripts/verify-build.mjs recomputes the hash from `dist/`.

import { createHash } from "node:crypto";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { articleMarkdown } from "../lib/article-markdown";

export const prerender = true;

export const GET: APIRoute = async () => {
  const articles = await getCollection("articles", (entry) => !entry.data.draft);
  const files = new Map(articles.map((a) => [`${a.data.category}/${a.id}.md`, articleMarkdown(a)]));
  const hash = createHash("sha256");
  for (const path of [...files.keys()].sort()) hash.update(`${path}\0${files.get(path)}\0`);
  return new Response(JSON.stringify({ version: hash.digest("hex"), articles: files.size }));
};
