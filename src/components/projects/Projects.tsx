import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { usePinnedProjects } from "@/hooks/usePinnedProjects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = usePinnedProjects();

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-28"
    >
      <h2 className="mb-16 text-center text-4xl font-bold tracking-tight">
        Featured Projects
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.github}
            {...project}
          />
        ))}
      </div>
      <div className="mt-14 text-center">
        <a
          href="https://github.com/nishchay-joshi"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            items-center
            gap-2
            text-zinc-400
            transition-colors
            hover:text-white
          "
        >
          View all repositories
          <FaArrowUpRightFromSquare className="text-sm" />
        </a>
      </div>
    </section>
  );
}