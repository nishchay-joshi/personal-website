import { FaArrowUpRightFromSquare } from "react-icons/fa6";

type Props = {
  title: string;
  description: string;
  tech: string[];
  github: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  github,
}: Props) {
  return (
    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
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
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 break-words text-2xl font-semibold">
          {title}
        </h3>
        <FaArrowUpRightFromSquare
          className="
            shrink-0
            text-zinc-500
            transition-transform
            duration-300
            group-hover:rotate-45
          "
        />
      </div>
      {description && (
        <p className="mt-5 break-words leading-7 text-zinc-400">
          {description}
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="
              rounded-full
              border
              border-zinc-800
              px-3
              py-1
              text-sm
              text-zinc-300
            "
          >
            {item}
          </span>
        ))}
      </div>
    </a>
  );
}