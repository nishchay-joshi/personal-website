import MusicCard from "./MusicCard";
import SocialLinks from "./SocialLinks";
import TypingText from "./TypingText";

import pinkFloyd from "@/assets/images/pink-floyd.png";
import linkinPark from "@/assets/images/linkin-park.png";

export default function Hero() {
  return (
    <section className="min-h-dvh flex items-center justify-center px-6 lg:px-10">
      <div className="w-full max-w-[1280px]">
        <div
          className="
            grid
            items-center
            gap-12

            lg:grid-cols-[240px_1fr_240px]
            xl:grid-cols-[270px_1fr_270px]
          "
        >
          <MusicCard
            image={pinkFloyd}
            artist="Pink Floyd"
            type="pinkfloyd"
          />
          <div className="flex flex-col items-center">
            <p className="mb-3 text-zinc-500">
              Hello, I'm
            </p>
            <h1
              className="
                text-center
                font-bold
                leading-none
                tracking-tight
                text-[clamp(3.4rem,6vw,5.6rem)]
              "
            >
              Nishchay
              <br />
              Joshi
            </h1>
            <TypingText />
            <SocialLinks />
            <div className="mt-10 text-sm text-zinc-600">
              Scroll ↓
            </div>
          </div>
          <MusicCard
            image={linkinPark}
            artist="Linkin Park"
            type="linkinpark"
          />
        </div>
      </div>
    </section>
  );
}