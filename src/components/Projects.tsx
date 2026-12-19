import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { inDevelopmentProjects, isInternal, shippedProjects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** The card's title links to the app's page and stretches over the whole card. */
const TitleLink = ({ project }: { project: Project }) => {
  const className =
    "rounded-sm outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring";
  if (!project.detailPage) return <>{project.title}</>;
  return isInternal(project.detailPage) ? (
    <Link to={project.detailPage} className={className}>
      {project.title}
    </Link>
  ) : (
    <a href={project.detailPage} target="_blank" rel="noopener noreferrer" className={className}>
      {project.title}
    </a>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const clickable = !!project.detailPage;
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[1.75rem] border border-border/80 bg-card p-6 shadow-soft transition duration-300",
        clickable && "hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-large",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-16 w-16 rounded-[22.5%] object-cover shadow-medium ring-1 ring-black/5"
        />
        {clickable && (
          <ArrowUpRight
            aria-hidden
            className="h-5 w-5 text-muted-foreground opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
          />
        )}
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight">
        <TitleLink project={project} />
      </h3>
      <p className="mt-2 flex-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>

      <p className="mt-5 text-xs font-medium text-muted-foreground/90">{project.tags.join(" · ")}</p>

      {project.links.length > 0 && (
        // Above the stretched title link, so these stay clickable on their own.
        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-full border border-border bg-background/60 px-3 text-xs font-medium transition hover:border-foreground/30 hover:bg-background"
            >
              {link.label}
              <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

const ComingSoonCard = ({ project }: { project: Project }) => (
  <article className="flex flex-col gap-4 rounded-[1.75rem] border border-dashed border-border bg-card/50 p-6 sm:flex-row sm:items-center">
    <img
      src={project.image}
      alt=""
      loading="lazy"
      className="h-14 w-14 shrink-0 rounded-[22.5%] object-cover shadow-soft ring-1 ring-black/5"
    />
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">In development</span>
      </div>
      <p className="mt-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
    </div>
  </article>
);

const Projects = () => {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="live-pulse h-1.5 w-1.5 rounded-full" aria-hidden />
              In production
            </p>
            <h2 id="work-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Apps I've made
            </h2>
          </div>
          <p className="max-w-md text-pretty text-muted-foreground">
            Apps, tools and developer products I design, build and ship myself, on Apple platforms and Android.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {shippedProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {inDevelopmentProjects.length > 0 && (
          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Coming next</p>
            <div className="mt-4 grid gap-4">
              {inDevelopmentProjects.map((project) => (
                <ComingSoonCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
