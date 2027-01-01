import type { ComponentProps } from "react";
import Markdown from "react-markdown";
import { Link, useLoaderData } from "react-router";
import { FaGithub } from "react-icons/fa";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "highlight.js/styles/github-dark.css";
import BlogDetails from "@/components/blogs/BlogDetails";
import TechTags from "@/components/blogs/TechTags";
import Footer from "@/components/footer/Footer";
import type { loadBlog } from "@/data/blogs";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFound from "./NotFound";

type LoadedBlog = Awaited<ReturnType<typeof loadBlog>>;

function MarkdownLink({ href = "", children }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link to={href}>{children}</Link>;
  if (href.startsWith("#")) return <a href={href}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function MarkdownTable({ children }: ComponentProps<"table">) {
  return <div className="overflow-x-auto"><table>{children}</table></div>;
}

export default function BlogPost() {
  const data = useLoaderData<LoadedBlog>();
  return data ? <Post {...data} /> : <NotFound />;
}

function Post({ blog, body }: NonNullable<LoadedBlog>) {
  usePageTitle(blog.title);

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-28">
        <header className="mb-12 border-b border-zinc-800 pb-12">
          <BlogDetails blog={blog} />
          <h1 className="mt-3 break-words text-4xl font-bold tracking-tight">
            {blog.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-400">
            {blog.description}
          </p>
          <TechTags tech={blog.tech} />
          {blog.github && (
            <a
              href={blog.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-8
                inline-flex
                items-center
                gap-2
                text-zinc-400
                transition-colors
                hover:text-white
              "
            >
              <FaGithub />
              View on GitHub
            </a>
          )}
        </header>
        <article className="blog-body prose prose-zinc prose-invert max-w-none break-words">
          <Markdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{ a: MarkdownLink, table: MarkdownTable }}
          >
            {body}
          </Markdown>
        </article>
        <Link
          to="/blogs"
          className="mt-16 inline-block text-zinc-400 transition-colors hover:text-white"
        >
          ← All blogs
        </Link>
      </main>
      <Footer />
    </div>
  );
}
