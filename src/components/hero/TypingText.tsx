import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
  return (
    <div className="mt-8 text-xl text-zinc-400 h-10">

      <TypeAnimation
        sequence={[
          "Building backend systems.",
          2000,
          "Exploring ML.",
          2000,
          "Music addict.",
          2000,
          "McLaren supporter.",
          2000,
          "Tottenham Hostpurs Fan.",
          2000,
        ]}
        speed={50}
        repeat={Infinity}
      />

    </div>
  );
}