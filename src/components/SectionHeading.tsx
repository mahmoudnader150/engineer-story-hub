import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Sits opposite the title on wide screens */
  children?: ReactNode;
}

const SectionHeading = ({ eyebrow, title, children }: SectionHeadingProps) => (
  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div className="flex flex-col gap-1">
      <p className="font-mono text-xs uppercase tracking-[0.6px] text-sky">{eyebrow}</p>
      <h2 className="text-[30px] font-bold leading-9 tracking-[-0.75px] sm:text-4xl sm:leading-[42px]">{title}</h2>
    </div>
    {children}
  </div>
);

export default SectionHeading;
