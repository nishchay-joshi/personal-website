import { Link, NavLink } from "react-router";
import { sections } from "@/data/sections";

// Sits on top of the page instead of taking up space, so page layouts don't shift.
export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0">
      <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6 text-sm">
        <Link
          to="/"
          className="text-zinc-400 transition-colors hover:text-white"
        >
          Home
        </Link>
        <div className="flex gap-6">
          {sections.map((section) => (
            <NavLink
              key={section.to}
              to={section.to}
              className="
                text-zinc-400
                transition-colors
                hover:text-white
                aria-[current=page]:text-white
              "
            >
              {section.title}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
