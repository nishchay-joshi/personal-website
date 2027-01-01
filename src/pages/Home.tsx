import Footer from "@/components/footer/Footer";
import SectionCard from "@/components/home/SectionCard";
import { sections } from "@/data/sections";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Home() {
  usePageTitle();

  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16">
        <p className="mb-3 text-center text-zinc-500">
          Hello, I'm
        </p>
        <h1
          className="
            text-center
            font-bold
            leading-none
            tracking-tight
            text-[clamp(3rem,9vw,5.6rem)]
          "
        >
          Nishchay Joshi
        </h1>
        <div className="mt-16 grid gap-6 md:auto-cols-fr md:grid-flow-col">
          {sections.map((section) => (
            <SectionCard
              key={section.to}
              {...section}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
