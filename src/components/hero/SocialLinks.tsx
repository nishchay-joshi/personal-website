import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import {
  SiCodeforces,
  SiLeetcode,
} from "react-icons/si";

const links = [
  {
    name: "GitHub",
    icon: <FaGithub className="text-white text-lg" />,
  },
  {
    name: "LeetCode",
    icon: <SiLeetcode className="text-[#FFA116] text-lg" />,
  },
  {
    name: "Codeforces",
    icon: <SiCodeforces className="text-[#3B82F6] text-lg" />,
  },
  {
    name: "Resume",
    icon: null,
  },
  {
    name: "Email",
    icon: <FaEnvelope className="text-red-400 text-lg" />,
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin className="text-[#0A66C2] text-lg" />,
  },
];

export default function SocialLinks() {
  return (
    <div
      className="
        mt-10
        grid
        grid-cols-3
        gap-3
        w-full
        max-w-[480px]
      "
    >
      {links.map((link) => (
        <button
          key={link.name}
          className="
            h-12
            rounded-xl
            border
            border-zinc-800
            bg-zinc-950
            flex
            items-center
            justify-center
            gap-2

            transition-all
            duration-300

            hover:border-zinc-700
            hover:-translate-y-1
          "
        >
          {link.icon}
          <span className="text-sm">
            {link.name}
          </span>
        </button>
      ))}
    </div>
  );
}