export default function TechTags({ tech }: { tech: string[] }) {
  if (tech.length === 0) return null;

  return (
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
  );
}
