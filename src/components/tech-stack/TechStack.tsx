import { techStack } from "@/data/techStack";

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="mx-auto max-w-6xl px-6 py-28"
    >
      <h2 className="mb-16 text-center text-4xl font-bold tracking-tight">
        Tech Stack
      </h2>
      <div className="mx-auto max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 md:p-10">
        <div className="mb-10 font-mono text-sm text-zinc-500">
          nishchay@portfolio:~$ stack --list
        </div>
        <div className="space-y-8">
          {Object.entries(techStack).map(([category, skills]) => (
            <div
              key={category}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <h3
                className="
                  font-mono
                  text-base
                  font-semibold
                  text-zinc-200
                "
              >
                {category}
              </h3>
              <div
                className="
                  flex
                  flex-wrap
                  gap-x-3
                  gap-y-2
                  text-zinc-400
                "
              >
                {skills.map((skill, index) => (
                  <span
                    key={skill}
                    className="
                      font-mono
                      transition-colors
                      duration-300
                      hover:text-white
                    "
                  >
                    {skill}
                    {index !== skills.length - 1 && (
                      <span className="ml-3 text-zinc-700">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}