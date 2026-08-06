import { interests } from "@/data/interests";

export default function Interests() {
  return (
    <section
      id="interests"
      className="mx-auto max-w-6xl px-6 py-28"
    >
      <h2 className="mb-16 text-center text-4xl font-bold tracking-tight">
        Interests
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {interests.map((interest) => (
          <div
            key={interest.title}
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-950
              p-7
              transition-all
              duration-300
              hover:border-zinc-700
            "
          >
            <h3 className="text-xl font-semibold">
              {interest.title}
            </h3>
            <p className="mt-4 leading-7 text-zinc-400">
              {interest.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}