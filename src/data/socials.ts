import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  SiCodeforces,
  SiLeetcode,
} from "react-icons/si";

export const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    color: "text-white",
    href: "https://github.com/nishchay-joshi",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    color: "text-[#FFA116]",
    href: "https://leetcode.com/u/COYSCOYSCOYS/",
  },
  {
    name: "Codeforces",
    icon: SiCodeforces,
    color: "text-[#3B82F6]",
    href: "https://codeforces.com/profile/nishchayjoshi900",
  },
  {
    name: "Resume",
    icon: null,
    color: "",
    href: "/resume.pdf",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    color: "text-red-400",
    href: "mailto:nishchayjoshi900@gmail.com",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    color: "text-[#0A66C2]",
    href: "https://www.linkedin.com/in/nishchay-joshi-12455337a/",
  },
];