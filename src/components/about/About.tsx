import { about } from "@/data/about";
import me from "@/assets/images/me.png";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-6 py-24 lg:py-28"
    >
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight lg:mb-16">
        About
      </h2>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr] lg:gap-14">
        <div className="flex justify-center">
          <img
            src={me}
            alt="Nishchay Joshi"
            className="
              h-48
              w-48
              rounded-full
              border
              border-zinc-800
              object-cover

              lg:h-56
              lg:w-56
            "
          />
        </div>
        <div>
          <p className="text-base leading-8 text-zinc-300 lg:text-lg lg:leading-9">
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