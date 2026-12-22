import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import ProjectDialog from "@/components/ProjectDialog";
import ProjectFilters from "@/components/ProjectFilters";
import { projects, type Project } from "@/data/portfolio-data";
import { useProjectFilter } from "@/hooks/use-project-filter";

const Projects = () => {
  const filter = useProjectFilter(projects);
  const [inspected, setInspected] = useState<Project | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container-custom flex flex-grow flex-col gap-6 py-16">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs uppercase tracking-[0.6px] text-sky">Archive</p>
          <h1 className="text-4xl font-bold leading-[42px] tracking-[-0.75px]">All Projects</h1>
        </div>
        <ProjectFilters {...filter} />
        {filter.matches.length === 0 && (
          <p className="py-8 text-center text-muted-foreground">No projects match that filter.</p>
        )}
        <div className="grid gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
          {filter.matches.map((project) => (
            <ProjectCard key={project.title} project={project} onInspect={setInspected} />
          ))}
        </div>
      </main>
      <Footer />
      <ProjectDialog project={inspected} onClose={() => setInspected(null)} />
    </div>
  );
};

export default Projects;
