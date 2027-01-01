import type { CollectionEntry } from "astro:content";
import { localizeArticleData } from "./content-localization";

/** The markdown twin of an article: "# <Title>", then the body without frontmatter. */
export function articleMarkdown(article: CollectionEntry<"articles">): string {
  // `entry.body` contains the post-frontmatter markdown body for content-collection
  // md entries. If Astro ever changes this, the smoke check in scripts/verify-build.mjs
  // will catch frontmatter leakage.
  const rawBody = (article.body ?? "").trimStart();
  const data = localizeArticleData(article, "en");
  return `# ${data.title}\n\n${rawBody}${rawBody.endsWith("\n") ? "" : "\n"}`;
}
