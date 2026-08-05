import { about } from "@/data/about";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-28"
    >
      <h2 className="mb-16 text-center text-4xl font-bold tracking-tight">
        About
      </h2>
      <div className="grid gap-14 lg:grid-cols-[220px_1fr]">
        <div className="flex justify-center">
          <img
            src="src/assets/images/me.png"
            alt="Nishchay Joshi"
            className="
              h-56
              w-56
              rounded-full
              object-cover
              border
              border-zinc-800
            "
          />
        </div>
        <div>
          <p className="text-lg leading-9 text-zinc-300">
            {about.intro}
          </p>
          <div className="mt-10">
            <h3 className="text-xl font-semibold">
              Education
            </h3>
            <p className="mt-3 text-zinc-400">
              {about.education.degree}
            </p>
            <p className="text-zinc-400">
              {about.education.college}
            </p>
            <p className="text-zinc-500">
              {about.education.year}
            </p>
          </div>
          <div className="mt-10">
            <h3 className="mb-4 text-xl font-semibold">
              Interests
            </h3>
            <div className="flex flex-wrap gap-3">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="
                    rounded-full
                    border
                    border-zinc-800
                    px-4
                    py-2
                    text-sm
                    text-zinc-300
                  "
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}