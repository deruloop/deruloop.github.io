import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Clock } from "lucide-react";
import packd from "@/assets/packd.png";
import exoreaderIcon from "@/assets/exoreader-icon.png";
import voltaSdkImage from "@/assets/voltasdk-icon.svg";
import ravioloIcon from "@/assets/raviolo-icon.png";
import konuqIcon from "@/assets/konuq-icon.png";
import raiuIcon from "@/assets/raiu-icon.png";
import ciappittiIcon from "@/assets/ciappitti-icon.png";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  appStore?: string;
  website?: string;
  websiteLabel?: string;
  links?: { label: string; href: string }[];
  detailPage?: string;
  comingSoon?: boolean;
};

// Exoreader is in Play Store testing. On the web, send people to the tester
// opt-in page; on an Android device, open the Play Store listing directly.
const exoreaderPlayUrl =
  typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)
    ? "https://play.google.com/store/apps/details?id=dev.deruloop.exoreader"
    : "https://play.google.com/apps/testing/dev.deruloop.exoreader";

const projects: Project[] = [
  {
    title: "Konuq",
    description: "A note-taking app that lets you publish custom hubs of notes to the web. Organize your thinking, then share it as your own space.",
    image: konuqIcon,
    tags: ["SwiftUI", "iOS", "AI", "KMP", "Swift", "Android", "Kotlin"],
    appStore: "https://apps.apple.com/it/app/konuq/id6766824990",
    detailPage: "https://konuq.app",
  },
  {
    title: "Packd",
    description: "Trip organizer, packing list manager and more! With AI integration and VisionOS support.",
    image: packd,
    tags: ["SwiftUI", "CloudKit", "VisionOS", "AI"],
    appStore: "https://apps.apple.com/it/app/packd/id6593688485",
    detailPage: "/packd/",
  },
  {
    title: "Exoreader",
    description: "A calm, chronological reader for Bluesky. No algorithm. No noise. Just the posts, in order.",
    image: exoreaderIcon,
    tags: ["SwiftUI", "iOS", "macOS", "Android", "Kotlin"],
    detailPage: "/exoreader/",
    links: [
      { label: "App Store", href: "https://apps.apple.com/it/app/exoreader/id6787238142" },
      { label: "Google Play", href: exoreaderPlayUrl },
    ],
  },
  {
    title: "VoltaSDK",
    description: "A Swift SDK that decides which AI model should answer each call, preferring on-device when possible and falling back with privacy-aware rules.",
    image: voltaSdkImage,
    tags: ["Swift", "AI", "SDK", "iOS"],
    website: "https://github.com/deruloop/VoltaSDK",
    websiteLabel: "GitHub Repo",
    detailPage: "https://github.com/deruloop/VoltaSDK",
  },
  {
    title: "Raviolo",
    description: "An AI-first meal companion. Smart shopping lists by aisle, a home for every recipe, and instant dish ideas when the fridge feels uninspired.",
    image: ravioloIcon,
    tags: ["SwiftUI", "iOS", "AI", "KMP", "Swift", "Android", "Kotlin"],
    appStore: "https://apps.apple.com/it/app/raviolo/id6816085710",
    detailPage: "/raviolo/",
  },
  {
    title: "Ciappitti",
    description: "A free, slightly wonky ChatGPT for iPhone and iPad, running on Apple's on-device model and Private Cloud Compute. Named after how my nephew says ChatGPT.",
    image: ciappittiIcon,
    tags: ["SwiftUI", "iOS", "AI", "Swift", "CloudKit"],
    appStore: "https://apps.apple.com/it/app/ciappitti/id6827985857",
    detailPage: "/ciappitti/",
  },
  {
    title: "Raiu",
    description: "An AI fitness tracker and personal trainer. Custom training plans, guided exercises, and progress worth sharing.",
    image: raiuIcon,
    tags: ["SwiftUI", "iOS", "AI", "KMP", "Swift", "Android", "Kotlin"],
    comingSoon: true,
  },
];

const shippedProjects = projects.filter((p) => !p.comingSoon);
const inDevelopmentProjects = projects.filter((p) => p.comingSoon);

const ProjectCard = ({ project }: { project: Project }) => {
  // An app still in development opens its page once it has one.
  const clickable = !!project.detailPage;
  return (
            <Card
              className={
                "group overflow-hidden transition-all duration-300 border-2 " +
                (clickable ? "hover:shadow-large cursor-pointer" : "cursor-default")
              }
              onClick={clickable ? () => window.open(project.detailPage, '_blank') : undefined}
              aria-disabled={!clickable || undefined}
            >
              <div className="flex flex-col md:flex-row">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 p-6 md:w-1/3 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={
                      "w-32 rounded-xl shadow-large transition-transform duration-500 " +
                      (clickable ? "group-hover:scale-105" : "")
                    }
                  />
                </div>

                <div className="md:w-2/3 flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      {project.comingSoon && (
                        <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                          Coming soon
                        </span>
                      )}
                    </div>
                    <CardDescription className="text-sm">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3 pt-0">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} className="text-xs bg-accent text-accent-foreground border-transparent">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {project.comingSoon && (
                        <span className="flex items-center gap-2 text-sm text-muted-foreground/60 cursor-not-allowed select-none">
                          <Clock className="h-4 w-4" />
                          In development
                        </span>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github className="h-4 w-4" />
                          Code
                        </a>
                      )}
                      {project.appStore && (
                        <a
                          href={project.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-4 w-4" />
                          App Store
                        </a>
                      )}
                      {project.website && (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-4 w-4" />
                          {project.websiteLabel ?? "Website"}
                        </a>
                      )}
                      {project.links?.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-4 w-4" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
  );
};

const GroupHeading = ({ label, primary = false }: { label: string; primary?: boolean }) => (
  <div className="flex items-center gap-4">
    <span
      className={
        primary
          ? "flex items-center gap-2 text-base font-bold uppercase tracking-[0.2em] text-foreground"
          : "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
      }
    >
      {primary && <span className="live-pulse h-2 w-2 rounded-full" aria-hidden />}
      {label}
    </span>
    <div className={"h-px flex-1 " + (primary ? "bg-primary/40" : "bg-border")} />
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="pt-2 pb-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-4xl font-bold">Personal Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of apps, tools, and developer products I&apos;ve built across Apple platforms.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <GroupHeading label="In production" primary />
            {shippedProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          {inDevelopmentProjects.length > 0 && (
            <div className="space-y-6">
              <GroupHeading label="In development" />
              {inDevelopmentProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
