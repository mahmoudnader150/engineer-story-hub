import portrait from "@/assets/portrait.jpeg";
import Icon from "@/components/Icon";
import { activeFocus, heroLines, heroMetrics, RESUME_URL } from "@/data/portfolio-data";
import { useSectionNav } from "@/hooks/use-section-nav";
import { useTypewriter } from "@/hooks/use-typewriter";
import { cn } from "@/lib/utils";

const HeroSection = () => {
  const goTo = useSectionNav();
  const typed = useTypewriter(heroLines);

  return (
    <section id="top" className="container-custom grid gap-6 pt-8 lg:grid-cols-12">
      {/* Narrative and metrics */}
      <div className="flex flex-col justify-between gap-8 rounded border bg-card/90 p-5 backdrop-blur-sm sm:p-8 lg:col-span-8">
        <div className="flex flex-col items-start gap-6">
          <p className="label-mono flex items-center gap-1 rounded-sm border border-sky bg-badge px-3 py-1 uppercase text-badge-foreground">
            <span className="relative mr-1 flex size-2 shrink-0">
              <span className="absolute inset-0 animate-ping rounded-full bg-sky" />
              <span className="size-2 rounded-full bg-sky" />
            </span>
            SWE @ IBM Egypt · Open to opportunities
          </p>

          <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-1.5px] sm:text-5xl lg:text-[56px] lg:leading-[62px]">
            Mahmoud Nader Ali
            <br />— Software Engineer.
          </h1>

          <p className="flex min-h-[38px] max-w-full items-center gap-1 rounded-sm border bg-raised/90 px-3 py-2 font-mono text-[13px] leading-5">
            <span className="sr-only">{heroLines.join(", ")}</span>
            <span aria-hidden="true" className="text-sky">{">_"}</span>
            <span aria-hidden="true" className="text-primary">{typed}</span>
            <span aria-hidden="true" className="caret font-bold text-sky">|</span>
          </p>

          <p className="max-w-[693px] leading-[26px] text-muted-foreground">
            Passionate about problem-solving, scalable architecture, and building robust web, mobile, and AI
            applications. Currently a Software Engineer (Fullstack Developer) at{" "}
            <strong className="font-semibold text-foreground">IBM — Egypt</strong>, grounded in competitive
            programming and AI systems.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button type="button" onClick={() => goTo("work")} className="btn-primary">
              View My Work
              <Icon name="arrow_forward" />
            </button>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Icon name="download" />
              Download Resume
            </a>
          </div>
        </div>

        <dl className="grid gap-4 border-t pt-6 sm:grid-cols-3">
          {heroMetrics.map((metric) => (
            <div key={metric.value} className="flex flex-col-reverse gap-1">
              <dt className="label-mono text-muted-foreground">{metric.label}</dt>
              <dd
                className={cn(
                  "font-display text-2xl font-semibold leading-[30px] tracking-[-0.25px]",
                  metric.highlight && "text-sky"
                )}
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Portrait and current focus */}
      <div className="flex flex-col gap-4 rounded border bg-raised/90 p-4 backdrop-blur-sm lg:col-span-4">
        <div className="flex items-center gap-4 rounded-sm border bg-card p-4">
          <div className="size-28 shrink-0 overflow-hidden rounded-sm border border-primary/40 bg-highest">
            {/* Zoomed in on the face: the photo has other people around the edges */}
            <img
              src={portrait}
              alt="Mahmoud Nader Ali, Software Engineer at IBM Egypt"
              width={346}
              height={346}
              className="size-full origin-[42%_30%] scale-[1.7] object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="label-mono uppercase text-sky">Giza, Egypt</p>
            <p className="font-display font-semibold">Mahmoud Nader</p>
            <p className="text-sm leading-[22px] text-muted-foreground">Full-Stack & AI SWE</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-6 rounded-sm border bg-card p-4">
          <h2 className="flex items-center justify-between border-b pb-1">
            <span className="label-mono font-normal uppercase text-sky">Active focus</span>
            <Icon name="deployed_code" className="text-primary" />
          </h2>
          <dl className="flex flex-col gap-2">
            {activeFocus.map((focus) => (
              <div key={focus.label} className="flex items-center justify-between gap-3">
                <dt className="text-sm leading-[22px] text-muted-foreground">{focus.label}</dt>
                <dd className={cn("label-mono text-right", focus.highlight && "text-sky")}>{focus.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-sm border bg-card p-4">
          <div className="flex flex-col gap-1">
            <p className="label-mono uppercase text-sky">Current role</p>
            <p className="font-display font-semibold">Software Engineer @ IBM</p>
          </div>
          <button
            type="button"
            onClick={() => goTo("info")}
            aria-label="Jump to experience"
            className="flex size-9 shrink-0 items-center justify-center rounded-sm border text-primary transition-colors hover:border-primary"
          >
            <Icon name="arrow_downward" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
