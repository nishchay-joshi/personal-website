import { Link } from "react-router";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        Page not found
      </h1>
      <Link
        to="/"
        className="mt-6 text-zinc-400 transition-colors hover:text-white"
      >
        Go to the home page
      </Link>
    </main>
  );
}
