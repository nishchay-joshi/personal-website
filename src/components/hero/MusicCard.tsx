import { useEffect, useState } from "react";
import {
  linkinParkSongs,
  pinkFloydSongs,
} from "@/data/music";

type Props = {
  image: string;
  artist: string;
  type: "pinkfloyd" | "linkinpark";
};


export default function MusicCard({
  image,
  artist,
  type,
}: Props) {

  const songs =
    type === "pinkfloyd"
      ? pinkFloydSongs
      : linkinParkSongs;

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % songs.length);
    }, 15000);

    return () => clearInterval(interval);
  }, [songs.length]);

  const song = songs[index];

  return (
  <div
    className="
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-950
      p-5
      transition-all
      duration-500
    "
  >
    <img
      src={image}
      alt={artist}
      className="
        aspect-[4/5]
        w-full
        rounded-2xl
        object-cover
      "
    />
    <p
      className="
        mt-5
        text-[0.6875rem]
        uppercase
        tracking-[0.35em]
        text-zinc-500
      "
    >
      {artist}
    </p>
    <div className="min-h-[4.5rem]">
      <h3 className="mt-2 text-2xl font-semibold leading-tight">
        {song.title}
      </h3>
      <p className="mt-1 text-sm text-zinc-500">
        {song.year}
      </p>
    </div>
    <p className="mt-4 text-sm italic text-zinc-400 transition-opacity duration-500">
      "{song.quote}"
    </p>
  </div>
);
}