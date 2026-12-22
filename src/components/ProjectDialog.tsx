import Icon from "@/components/Icon";
import TagList from "@/components/TagList";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/portfolio-data";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectDialog = ({ project, onClose }: ProjectDialogProps) => (
  <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
    {project && (
      <DialogContent className="max-w-[calc(100%-2rem)] rounded bg-card p-6 sm:max-w-lg sm:rounded">
        <div className="flex flex-col gap-1 pr-6">
          <p className="label-mono uppercase text-sky">{project.eyebrow}</p>
          <DialogTitle className="text-2xl leading-8">{project.title}</DialogTitle>
        </div>
        <DialogDescription className="leading-[22px]">{project.description}</DialogDescription>
        {project.tags && <TagList tags={project.tags} />}
        <div className="flex flex-wrap gap-3 border-t pt-4">
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Live Demo
              <Icon name="arrow_forward" />
            </a>
          )}
          {project.repos.map((repo) => (
            <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Icon name="code" />
              {repo.label}
            </a>
          ))}
        </div>
      </DialogContent>
    )}
  </Dialog>
);

export default ProjectDialog;
