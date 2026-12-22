import { useState } from "react";
import FilterTabs from "@/components/FilterTabs";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import TagList from "@/components/TagList";
import { skillFilters, skillGroups, type SkillDomain } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const SkillsSection = () => {
  const [domain, setDomain] = useState<SkillDomain | "all">("all");
  const groups = skillGroups.filter((group) => domain === "all" || group.domain === domain);

  return (
    <section id="skills" className="border-t">
      <div className="container-custom flex flex-col gap-8 py-16">
        <SectionHeading eyebrow="02 // Technical capabilities" title="Skills & Architecture Matrix">
          <FilterTabs label="Skill domains" options={skillFilters} value={domain} onChange={(id) => setDomain(id)} />
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const isAi = group.domain === "ai";
            return (
              <article key={group.title} className="panel-sheen flex flex-col justify-between gap-5 p-6">
                <div className="flex flex-col gap-4">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight min-[400px]:tracking-normal">
                      <Icon name={group.icon} size={22} className={isAi ? "text-sky" : "text-primary"} />
                      {group.title}
                    </h3>
                    <span className="label-mono text-sky">{group.level}%</span>
                  </header>
                  <div className="h-1.5 overflow-hidden rounded-sm bg-raised" aria-hidden="true">
                    <div className={cn("h-full", isAi ? "bg-sky" : "bg-primary")} style={{ width: `${group.level}%` }} />
                  </div>
                  <p className="text-sm leading-[22px] text-muted-foreground">{group.description}</p>
                </div>
                <TagList tags={group.items} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
