import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";

type Props = {
  title: string;
  description: string;
  to: string;
};

export default function SectionCard({ title, description, to }: Props) {
  return (
    <Link
      to={to}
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
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">
          {title}
        </h2>
        <FaArrowRight
          className="
            shrink-0
            text-zinc-500
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </div>
      <p className="mt-5 leading-7 text-zinc-400">
        {description}
      </p>
    </Link>
  );
}
