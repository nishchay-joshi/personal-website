export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-zinc-400">
            Built with React, TypeScript and Tailwind CSS.
          </p>
          <p className="text-sm text-zinc-500">
            Designed & developed by Nishchay Joshi.
          </p>
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Nishchay Joshi
          </p>
        </div>
      </div>
    </footer>
  );
}