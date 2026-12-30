import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
  return (
    <div className="mt-8 min-h-10 text-center text-lg text-zinc-400 min-[360px]:text-xl">

      <TypeAnimation
        sequence={[
          "Building backend systems.",
          2000,
          "Exploring ML.",
          2000,
        ]}
        speed={50}
        repeat={Infinity}
      />

    </div>
  );
}