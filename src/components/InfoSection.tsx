import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import { experiences, profileFacts } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const InfoSection = () => (
  <section id="info" className="border-t bg-lowest/75 backdrop-blur-sm">
    <div className="container-custom flex flex-col gap-8 pb-16 pt-32">
      <SectionHeading eyebrow="01 // The origin story" title="About Me & Experience">
        <p className="text-sm leading-[22px] text-muted-foreground lg:w-[448px]">
          Grounded in algorithms and data structures from competitive programming, building full-stack, mobile, and AI
          systems.
        </p>
      </SectionHeading>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <article className="panel-sheen flex flex-col gap-4 p-6 lg:col-span-5">
          <header className="flex items-center justify-between gap-3 border-b pb-2">
            <h3 className="text-xl font-semibold">Engineer Profile</h3>
            <span className="label-mono uppercase text-sky">Giza, Egypt</span>
          </header>
          <p className="text-sm leading-[22px] text-muted-foreground">
            I'm a software engineer specializing in web and mobile applications, turning complex ideas into clean,
            efficient code. My journey started with algorithms and data structures in competitive programming (ECPC),
            and I'm fluent across multiple languages, backend frameworks, and modern AI agentic workflows.
          </p>
          <dl className="grid gap-4 pt-2 min-[420px]:grid-cols-2">
            {profileFacts.map((fact) => (
              <div key={fact.term} className="flex flex-col gap-1 rounded-sm bg-raised p-3">
                <dt className="label-mono uppercase text-muted-foreground">{fact.term}</dt>
                <dd className="text-sm font-semibold leading-5 tracking-[0.1px]">{fact.details}</dd>
              </div>
            ))}
          </dl>
        </article>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {experiences.map((experience) => (
            <li
              key={experience.title}
              className={cn("panel-sheen flex flex-col gap-4 p-6", experience.current && "border-primary")}
            >
              <div className="flex flex-col gap-1">
                <p className="label-mono flex items-center gap-2 uppercase text-sky">
                  {experience.current && (
                    <span className="rounded-sm bg-primary/15 px-2 py-0.5 text-primary">Now</span>
                  )}
                  {experience.period}
                </p>
                <h3 className="text-xl font-semibold">{experience.title}</h3>
                <p className="label-mono text-muted-foreground">{experience.company}</p>
              </div>
              {experience.points.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-[22px] text-muted-foreground">
                      <Icon name="arrow_right" className="mt-0.5 text-sky" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="flex flex-wrap gap-1">
                {experience.tags.map((tag) => (
                  <li key={tag} className="label-mono rounded-sm border px-2.5 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default InfoSection;
