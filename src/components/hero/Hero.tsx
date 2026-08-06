import MusicCard from "./MusicCard";
import SocialLinks from "./SocialLinks";
import TypingText from "./TypingText";

import pinkFloyd from "@/assets/images/pink-floyd.png";
import linkinPark from "@/assets/images/linkin-park.png";

export default function Hero() {
  return (
    <section className="flex min-h-dvh items-center justify-center px-6 py-12 lg:px-10">
      <div className="w-full max-w-[1280px]">
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-10
            lg:grid-cols-[240px_1fr_240px]
            lg:gap-12
            xl:grid-cols-[270px_1fr_270px]
          "
        >
          <div className="order-2 lg:order-1">
            <MusicCard
              image={pinkFloyd}
              artist="Pink Floyd"
              type="pinkfloyd"
            />
          </div>
          <div className="order-1 flex flex-col items-center lg:order-2">
            <p className="mb-3 text-zinc-500">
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
              Nishchay
              <br />
              Joshi
            </h1>
            <TypingText />
            <SocialLinks />
            <div className="mt-8 text-sm text-zinc-600">
              Scroll ↓
            </div>
          </div>
          <div className="order-3">
            <MusicCard
              image={linkinPark}
              artist="Linkin Park"
              type="linkinpark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}