// The Projects section shows the repositories pinned on GitHub. An entry here
// overrides the title, description and tags of the pin with the same URL (delete
// it to use what GitHub says). The list is also shown while pins are loading, or
// if they can't be fetched.

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
};

export const projects: Project[] = [
  {
    title: "Port Master",
    description:
      "See which processes are listening on your TCP ports, then stop or restart them without leaving VS Code",
    tech: ["TypeScript"],
    github: "https://github.com/nishchay-joshi/port-master",
  },
  {
    title: "Swarm",
    description: "Backend load tester",
    tech: ["Python"],
    github: "https://github.com/nishchay-joshi/swarm",
  },
  {
    title: "FinTrack",
    description:
      "A full-stack personal finance tracker with authentication, wallets, categories and transaction management.",
    tech: ["FastAPI", "React", "PostgreSQL"],
    github: "https://github.com/nishchay-joshi/FinTrack-API",
  },
  {
    title: "Screenshot OCR",
    description:
      "Search through months of screenshots as if they were searchable notes.",
    tech: ["Python", "Tesseract OCR", "SQLite"],
    github: "https://github.com/nishchay-joshi/Screenshot-OCR",
  },
  {
    title: "Personal Website",
    description: "This portfolio, built with React, TypeScript and Tailwind CSS.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/nishchay-joshi/personal-website",
  },
  {
    title: "ASCII art generator",
    description:
      "A command-line application that converts images into ASCII art",
    tech: ["C++", "OpenCV", "CMake"],
    github: "https://github.com/nishchay-joshi/ascii-generator-cli",
  },
];
