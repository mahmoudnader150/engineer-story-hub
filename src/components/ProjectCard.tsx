import Icon from "@/components/Icon";
import TagList from "@/components/TagList";
import type { Project } from "@/data/portfolio-data";

interface ProjectCardProps {
  project: Project;
  onInspect: (project: Project) => void;
}

const ProjectCard = ({ project, onInspect }: ProjectCardProps) => (
  <article className="panel-sheen flex flex-col justify-between gap-4 p-6">
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <p className="label-mono uppercase text-sky">{project.eyebrow}</p>
        <h3 className="text-xl font-semibold">{project.title}</h3>
      </header>
      <p className="text-sm leading-[22px] text-muted-foreground">{project.summary ?? project.description}</p>
      {project.tags && <TagList tags={project.tags} />}
    </div>
    {/* Above the sheen so the links stay clickable and crisp */}
    <footer className="relative z-10 flex items-center justify-between gap-3 border-t pt-4">
      {project.liveLink ? (
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono text-link text-sky"
        >
          Live Demo ↗
        </a>
      ) : (
        <span className="label-mono text-muted-foreground">{project.note}</span>
      )}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title}`}
        className="btn gap-1 text-primary hover:text-foreground"
      >
        Inspect
        <Icon name="arrow_forward" size={16} />
      </button>
    </footer>
  </article>
);

export default ProjectCard;
