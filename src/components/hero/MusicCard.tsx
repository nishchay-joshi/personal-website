import { useEffect, useState } from "react";

type Props = {
  image: string;
  artist: string;
  type: "pinkfloyd" | "linkinpark";
};

const pinkFloydSongs = [
  {
    title: "Wish You Were Here",
    year: "1975",
    quote: "Shine on."
  },
  {
    title: "Comfortably Numb",
    year: "1979",
    quote: "Just a little pinprick."
  },
  {
    title: "Time",
    year: "1973",
    quote: "Ticking away..."
  },
  {
    title: "Echoes",
    year: "1971",
    quote: "Overhead the albatross..."
  },
  {
    title: "Money",
    year: "1973",
    quote: "It's a gas."
  }
];

const linkinParkSongs = [
  {
    title: "Breaking The Habit",
    year: "2003",
    quote: "One step at a time."
  },
  {
    title: "Waiting For The End",
    year: "2010",
    quote: "The hardest part."
  },
  {
    title: "Numb",
    year: "2003",
    quote: "I've become so numb."
  },
  {
    title: "Faint",
    year: "2003",
    quote: "I won't be ignored."
  },
  {
    title: "Lost",
    year: "2023",
    quote: "Found years later."
  }
];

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
        text-[11px]
        uppercase
        tracking-[0.35em]
        text-zinc-500
      "
    >
      {artist}
    </p>
    <div className="min-h-[72px]">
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