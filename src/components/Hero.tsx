import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import AutoplayVideo from "@/components/AutoplayVideo";
import BlueskyIcon from "@/components/BlueskyIcon";
import { appsOnTheStore } from "@/lib/projects";

// The logo video is transparent. Safari (and every browser on iOS) only
// renders alpha from HEVC; everything else from VP9 WebM. Chrome on macOS can
// play the HEVC file but drops its alpha, so the pick is by engine rather
// than by canPlayType. The opaque mp4 stays as a last-resort fallback.
const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
const isIOS =
  /iPhone|iPad|iPod/.test(ua) ||
  (/Macintosh/.test(ua) && typeof navigator !== "undefined" && navigator.maxTouchPoints > 1);
const isSafari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/.test(ua);
const useHevcLogo = isIOS || isSafari;

const stats = [
  { value: "6+", label: "years building for iOS" },
  { value: "10+", label: "companies shipped with" },
  { value: String(appsOnTheStore), label: "apps of my own on the App Store" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/deruloop", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/cristiano-calicchia-240253167", icon: Linkedin },
  { label: "Bluesky", href: "https://bsky.app/profile/deruloop.dev", icon: BlueskyIcon },
  { label: "Email", href: "mailto:cristiano@calicchia.dev", icon: Mail },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const Hero = () => {
  return (
    <section className="relative">
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pb-12 pt-6 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-10 md:pb-16 md:pt-14 lg:pt-20">
        <div className="relative order-1 flex justify-center md:order-2">
          {/* A soft gold glow behind the logo. It fades out well inside its
              box, so no edge of the hero can cut it off. */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.14),hsl(var(--accent)/0.05)_42%,transparent_68%)]"
          />
          <AutoplayVideo
            aria-hidden
            className="logo-animation relative h-48 w-48 object-contain sm:h-56 sm:w-56 md:h-80 md:w-80 lg:h-96 lg:w-96"
          >
            {useHevcLogo ? (
              <source src="/logo-animation-hevc.mov" type='video/mp4; codecs="hvc1"' />
            ) : (
              <source src="/logo-animation.webm" type="video/webm" />
            )}
            <source src="/logo-animation.mp4" type="video/mp4" />
          </AutoplayVideo>
        </div>

        <div className="order-2 text-center animate-in fade-in slide-in-from-bottom-2 duration-700 md:order-1 md:text-left">
          <p className="eyebrow">iOS &amp; Android developer · Italy</p>
          <h1 className="mt-4 text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[4rem]">
            I build calm, well-crafted apps for <span className="text-accent">iOS and Android</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:mx-0">
            I'm Cristiano Calicchia. I've spent the last years shipping apps with Swift and SwiftUI for banks,
            consultancies and product companies, and building a growing family of apps of my own with SwiftUI and
            Kotlin Multiplatform.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:justify-center md:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("work")}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-medium text-primary-foreground shadow-medium transition hover:bg-primary-hover"
            >
              See my apps
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card/60 px-6 text-[15px] font-medium transition hover:border-foreground/25 hover:bg-card"
            >
              Get in touch
            </button>
          </div>

          <ul className="mt-6 flex items-center justify-center gap-1 md:-ml-2.5 md:justify-start">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(!href.startsWith("mailto:") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-card hover:text-foreground"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-3 divide-x divide-border border-y border-border py-6">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center sm:px-6 md:text-left">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
