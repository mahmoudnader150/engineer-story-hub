import { iconPaths, type IconName } from "@/lib/icon-paths";
import { cn } from "@/lib/utils";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const Icon = ({ name, size = 18, className }: IconProps) => (
  <svg
    viewBox="0 -960 960 960"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    className={cn("shrink-0", className)}
  >
    <path d={iconPaths[name]} />
  </svg>
);

export default Icon;
