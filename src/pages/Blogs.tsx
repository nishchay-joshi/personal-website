import BlogCard from "@/components/blogs/BlogCard";
import Footer from "@/components/footer/Footer";
import { blogs } from "@/data/blogs";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Blogs() {
  usePageTitle("Blogs");

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-28">
        <h1 className="mb-16 text-center text-4xl font-bold tracking-tight">
          Blogs
        </h1>
        {blogs.length > 0 ? (
          <div className="grid gap-8">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.slug}
                blog={blog}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-zinc-400">
            No posts yet.
          </p>
        )}
      </main>
      <Footer />
    </div>
  );
}
