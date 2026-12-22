import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "@/components/Icon";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { profiles } from "@/data/portfolio-data";
import { useSectionNav } from "@/hooks/use-section-nav";
import type { IconName } from "@/lib/icon-paths";

const sections: { id: string; label: string; icon: IconName }[] = [
  { id: "info", label: "Info & Experience", icon: "work" },
  { id: "skills", label: "Skills", icon: "grid_view" },
  { id: "work", label: "Work", icon: "deployed_code" },
  { id: "contact", label: "Contact", icon: "mail" },
];

interface QuickNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QuickNav = ({ open, onOpenChange }: QuickNavProps) => {
  const goTo = useSectionNav();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onOpenChange]);

  const run = (action: () => void) => {
    onOpenChange(false);
    // Let the dialog release its scroll lock before moving the page.
    setTimeout(action, 50);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-2rem)] overflow-hidden rounded p-0 sm:max-w-lg sm:rounded"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <DialogTitle className="sr-only">Quick navigation</DialogTitle>
        <DialogDescription className="sr-only">Search for a section, page or profile to open.</DialogDescription>
        <Command>
          <CommandInput placeholder="Jump to..." className="h-12 font-mono text-[13px]" />
          <CommandList>
            <CommandEmpty>No matches.</CommandEmpty>
            <CommandGroup heading="Sections">
              {sections.map((section) => (
                <CommandItem key={section.id} onSelect={() => run(() => goTo(section.id))} className="gap-2 py-2.5">
                  <Icon name={section.icon} className="text-primary" />
                  {section.label}
                </CommandItem>
              ))}
              <CommandItem onSelect={() => run(() => navigate("/projects"))} className="gap-2 py-2.5">
                <Icon name="apps" className="text-primary" />
                All projects
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Profiles">
              {profiles.map((profile) => (
                <CommandItem
                  key={profile.label}
                  onSelect={() => {
                    onOpenChange(false);
                    window.open(profile.url, "_blank", "noopener,noreferrer");
                  }}
                  className="gap-2 py-2.5"
                >
                  <Icon name={profile.icon} className="text-sky" />
                  {profile.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
};

export default QuickNav;
