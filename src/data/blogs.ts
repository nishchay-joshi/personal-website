import type { BlogMeta } from "./blogMeta";

// Every src/content/blogs/<slug>.md file is a post at /blogs/<slug>.

export type Blog = BlogMeta & { slug: string };

// Production builds replace the details of drafts with null.
const metas = import.meta.glob<BlogMeta | null>("../content/blogs/*.md", {
  query: "?meta",
  import: "default",
  eager: true,
});

const bodies = import.meta.glob<string>("../content/blogs/*.md", { import: "default" });

export const blogs: Blog[] = Object.entries(metas)
  .flatMap(([path, meta]) =>
    meta ? [{ ...meta, slug: path.split("/").pop()!.replace(/\.md$/, "") }] : [],
  )
  .sort((a, b) => b.date.localeCompare(a.date));

export async function loadBlog(slug: string) {
  const blog = blogs.find((item) => item.slug === slug);
  if (!blog) return null;
  return { blog, body: await bodies[`../content/blogs/${slug}.md`]() };
}
