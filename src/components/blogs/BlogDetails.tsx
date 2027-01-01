import type { Blog } from "@/data/blogs";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <p className="font-mono text-sm text-zinc-500">
      <time dateTime={blog.date}>
        {dateFormat.format(new Date(blog.date))}
      </time>
      {blog.draft && " • Draft, only visible locally"}
    </p>
  );
}
