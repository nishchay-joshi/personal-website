import { Link } from "react-router";
import type { Blog } from "@/data/blogs";
import BlogDetails from "./BlogDetails";
import TechTags from "./TechTags";

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Link
      to={`/blogs/${blog.slug}`}
      className="
        block
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-950
        p-6
        sm:p-8
        transition-all
        duration-300
        hover:border-zinc-700
      "
    >
      <BlogDetails blog={blog} />
      <h2 className="mt-3 break-words text-2xl font-semibold">
        {blog.title}
      </h2>
      <p className="mt-5 break-words leading-7 text-zinc-400">
        {blog.description}
      </p>
      <TechTags tech={blog.tech} />
    </Link>
  );
}
