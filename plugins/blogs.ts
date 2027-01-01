import type { Plugin } from "vite";
import type { BlogMeta } from "../src/data/blogMeta.ts";

// Turns the Markdown files in src/content/blogs into modules:
//   post.md?meta  the details between the --- lines at the top of the file
//   post.md       the Markdown below them
// Mistakes in the details fail the build, so a broken post never gets deployed.
// Drafts are emptied in production builds, so their text is never published.

const FIELDS = ["title", "description", "date", "tech", "github", "draft"];

function isDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseBlog(source: string): { meta: BlogMeta; body: string } {
  const match = source
    .replace(/^\uFEFF/, "")
    .match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n([\s\S]*))?$/);
  if (!match) throw new Error("must start with post details between two --- lines");

  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const colon = line.indexOf(":");
    const key = line.slice(0, colon).trim();
    if (colon === -1 || !FIELDS.includes(key)) {
      throw new Error(`"${line}" is not one of: ${FIELDS.join(", ")}`);
    }
    fields[key] = line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }

  for (const key of ["title", "description", "date"]) {
    if (!fields[key]) throw new Error(`"${key}" is missing`);
  }
  if (!isDate(fields.date)) throw new Error(`date "${fields.date}" must be a real YYYY-MM-DD date`);
  if (fields.github && !fields.github.startsWith("https://")) {
    throw new Error("github must be a full https:// link");
  }
  if (fields.draft && !["true", "false"].includes(fields.draft)) {
    throw new Error("draft must be true or false");
  }

  return {
    meta: {
      title: fields.title,
      description: fields.description,
      date: fields.date,
      tech: (fields.tech ?? "").split(",").map((item) => item.trim()).filter(Boolean),
      github: fields.github || undefined,
      draft: fields.draft === "true",
    },
    body: match[2] ?? "",
  };
}

export function blogs(): Plugin {
  let isBuild = false;

  return {
    name: "blogs",
    enforce: "pre",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    transform(code, id) {
      const [file, query] = id.split("?");
      if (!/\/src\/content\/blogs\/[^/]+\.md$/.test(file)) return;

      let blog;
      try {
        blog = parseBlog(code);
      } catch (error) {
        this.error(`${file.split("/").pop()}: ${(error as Error).message}`);
      }

      const hidden = isBuild && blog.meta.draft;
      const value = query === "meta" ? (hidden ? null : blog.meta) : hidden ? "" : blog.body;
      return { code: `export default ${JSON.stringify(value)};`, map: null };
    },
  };
}
