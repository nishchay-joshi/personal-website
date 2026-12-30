import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { PinnedRepo } from "../../api/pinned";
import { projects, type Project } from "@/data/projects";

function toProject(repo: PinnedRepo): Project {
  const override = projects.find(
    (project) => project.github.toLowerCase() === repo.url.toLowerCase(),
  );
  // An empty override description falls back to the one on GitHub.
  if (override) {
    return { ...override, description: override.description || repo.description };
  }

  return {
    title: repo.name
      .split(/[-_]/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    description: repo.description,
    tech: repo.language ? [repo.language] : [],
    github: repo.url,
  };
}

async function fetchPinnedProjects() {
  const { data } = await axios.get<PinnedRepo[]>("/api/pinned", { timeout: 10000 });
  // A host without the API route answers with the HTML page instead of JSON.
  if (!Array.isArray(data)) throw new Error("Unexpected response");
  return data.map(toProject);
}

export function usePinnedProjects() {
  const { data } = useQuery({
    queryKey: ["pinned-projects"],
    queryFn: fetchPinnedProjects,
    staleTime: Infinity,
    retry: 1,
  });

  return data ?? projects;
}
