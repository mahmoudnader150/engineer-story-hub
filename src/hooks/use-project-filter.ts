import { useMemo, useState } from "react";
import type { Project, ProjectDomain } from "@/data/portfolio-data";

/** Filters projects by category and free text. Every word of the query has to match. */
export function useProjectFilter(projects: Project[]) {
  const [domain, setDomain] = useState<ProjectDomain | "all">("all");
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return projects.filter((project) => {
      if (domain !== "all" && !project.domains.includes(domain)) return false;
      const text = [project.title, project.eyebrow, project.summary, project.description, ...(project.tags ?? [])]
        .join(" ")
        .toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [projects, domain, query]);

  return { domain, setDomain, query, setQuery, matches, total: projects.length };
}
