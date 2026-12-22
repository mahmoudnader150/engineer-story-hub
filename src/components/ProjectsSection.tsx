import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import ProjectFilters from "@/components/ProjectFilters";
import SectionHeading from "@/components/SectionHeading";
import { GITHUB_URL, projects, type Project } from "@/data/portfolio-data";
import { useProjectFilter } from "@/hooks/use-project-filter";

const homeProjects = projects.filter((project) => project.tier !== "other");

const ProjectsSection = () => {
  const filter = useProjectFilter(homeProjects);
  const [inspected, setInspected] = useState<Project | null>(null);
  const featured = filter.matches.filter((project) => project.tier === "featured");
  const archive = filter.matches.filter((project) => project.tier === "archive");

  return (
    <section id="work" className="border-t bg-lowest/75 backdrop-blur-sm">
      <div className="container-custom flex flex-col gap-6 py-16">
        <SectionHeading eyebrow="03 // Featured work" title="Shipped Projects & Systems">
          <p className="text-sm leading-[22px] text-muted-foreground lg:w-[448px]">
            Production web apps, mobile platforms, and AI engines built across full-stack, computer vision, and game
            theory.
          </p>
        </SectionHeading>

        <ProjectFilters {...filter} />

        {featured.length > 0 && (
          <div className="grid gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.title} project={project} onInspect={setInspected} />
            ))}
          </div>
        )}
        {filter.matches.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">No projects match that filter.</p>
        )}

        <div className="flex flex-col gap-4 border-t pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-normal uppercase tracking-[0.6px] text-sky">
              More projects // Archive
            </h3>
            <a
              href={`${GITHUB_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-link text-primary"
            >
              View all on GitHub ↗
            </a>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {archive.map((project) => (
              <button
                key={project.title}
                type="button"
                onClick={() => setInspected(project)}
                className="panel-sheen flex flex-col gap-1 p-4 text-left hover:border-primary"
              >
                <span className="label-mono uppercase text-sky">{project.eyebrow}</span>
                <span className="font-display font-semibold">{project.title}</span>
                <span className="text-sm leading-[22px] text-muted-foreground">{project.summary}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <ProjectDialog project={inspected} onClose={() => setInspected(null)} />
    </section>
  );
};

export default ProjectsSection;
