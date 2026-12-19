import packd from "@/assets/packd.png";
import exoreaderIcon from "@/assets/exoreader-icon.png";
import voltaSdkImage from "@/assets/voltasdk-icon.svg";
import ravioloIcon from "@/assets/raviolo-icon.png";
import konuqIcon from "@/assets/konuq-icon.png";
import raiuIcon from "@/assets/raiu-icon.png";
import ciappittiIcon from "@/assets/ciappitti-icon.png";

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  description: string;
  image: string;
  /** Platforms and the stack, shown as a quiet line under the description. */
  tags: string[];
  /** Store and code links, shown as buttons on the card. */
  links: ProjectLink[];
  /** Where the card itself goes: a page on this site or an external site. */
  detailPage?: string;
  comingSoon?: boolean;
};

// Exoreader is in Play Store testing. On the web, send people to the tester
// opt-in page; on an Android device, open the Play Store listing directly.
const exoreaderPlayUrl =
  typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)
    ? "https://play.google.com/store/apps/details?id=dev.deruloop.exoreader"
    : "https://play.google.com/apps/testing/dev.deruloop.exoreader";

export const projects: Project[] = [
  {
    title: "Konuq",
    description: "A note-taking app that lets you publish custom hubs of notes to the web. Organize your thinking, then share it as your own space.",
    image: konuqIcon,
    tags: ["iOS", "Android", "SwiftUI", "KMP", "AI"],
    links: [{ label: "App Store", href: "https://apps.apple.com/it/app/konuq/id6766824990" }],
    detailPage: "https://konuq.app",
  },
  {
    title: "Packd",
    description: "Trip organizer, packing list manager and more, with AI built in and visionOS support.",
    image: packd,
    tags: ["iOS", "visionOS", "SwiftUI", "CloudKit", "AI"],
    links: [{ label: "App Store", href: "https://apps.apple.com/it/app/packd/id6593688485" }],
    detailPage: "/packd/",
  },
  {
    title: "Exoreader",
    description: "A calm, chronological reader for Bluesky. No algorithm. No noise. Just the posts, in order.",
    image: exoreaderIcon,
    tags: ["iOS", "macOS", "Android", "SwiftUI", "Kotlin"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/it/app/exoreader/id6787238142" },
      { label: "Google Play", href: exoreaderPlayUrl },
    ],
    detailPage: "/exoreader/",
  },
  {
    title: "Raviolo",
    description: "An AI-first meal companion. Smart shopping lists by aisle, a home for every recipe, and instant dish ideas when the fridge feels uninspired.",
    image: ravioloIcon,
    tags: ["iOS", "Android", "SwiftUI", "KMP", "AI"],
    links: [{ label: "App Store", href: "https://apps.apple.com/it/app/raviolo/id6816085710" }],
    detailPage: "/raviolo/",
  },
  {
    title: "Ciappitti",
    description: "A free, slightly wonky ChatGPT for iPhone and iPad, running on Apple's on-device model and Private Cloud Compute. Named after how my nephew says ChatGPT.",
    image: ciappittiIcon,
    tags: ["iOS", "iPadOS", "SwiftUI", "CloudKit", "AI"],
    links: [{ label: "App Store", href: "https://apps.apple.com/it/app/ciappitti/id6827985857" }],
    detailPage: "/ciappitti/",
  },
  {
    title: "VoltaSDK",
    description: "A Swift SDK that decides which AI model should answer each call, preferring on-device when possible and falling back with privacy-aware rules.",
    image: voltaSdkImage,
    tags: ["Swift", "SDK", "AI"],
    links: [{ label: "GitHub", href: "https://github.com/deruloop/VoltaSDK" }],
    detailPage: "https://github.com/deruloop/VoltaSDK",
  },
  {
    title: "Raiu",
    description: "An AI fitness tracker and personal trainer. Custom training plans, guided exercises, and progress worth sharing.",
    image: raiuIcon,
    tags: ["iOS", "Android", "SwiftUI", "KMP", "AI"],
    links: [],
    comingSoon: true,
  },
];

export const shippedProjects = projects.filter((p) => !p.comingSoon);
export const inDevelopmentProjects = projects.filter((p) => p.comingSoon);

/** Apps of mine people can download today. */
export const appsOnTheStore = shippedProjects.filter((p) =>
  p.links.some((link) => link.label === "App Store"),
).length;

export const isInternal = (href: string) => href.startsWith("/");
