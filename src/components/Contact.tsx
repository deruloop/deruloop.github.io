import { ArrowUpRight, Mail } from "lucide-react";
import { contactLinks, isExternal } from "@/lib/contacts";

const email = contactLinks.find((link) => link.label === "Email")!;
const elsewhere = contactLinks.filter((link) => link !== email);

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-panel px-6 py-12 text-panel-foreground shadow-large dark:ring-1 dark:ring-border sm:px-12 md:py-16">
          {/* A gradient, not a blurred circle: Safari draws blur in tiles and
              clips them square inside a rounded panel. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] bg-[radial-gradient(closest-side,hsl(var(--accent)/0.28),hsl(var(--accent)/0.1)_45%,transparent)]"
          />
          <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-panel-foreground/60">Contact</p>
              <h2 id="contact-title" className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a project in mind? Let's talk.
              </h2>
              <p className="mt-4 max-w-md text-pretty text-panel-foreground/70">
                Whether it's an app, a collaboration or a question about Swift, my inbox is open.
              </p>
              <a
                href={email.href}
                className="mt-8 inline-flex h-12 max-w-full items-center gap-2 rounded-full bg-panel-foreground px-6 text-[15px] font-medium text-panel transition hover:opacity-90"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{email.detail}</span>
              </a>
            </div>

            <ul className="grid gap-2 min-[480px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {elsewhere.map(({ label, detail, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(isExternal(href) && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-3 rounded-2xl border border-panel-foreground/15 px-4 py-3 transition hover:border-panel-foreground/35 hover:bg-panel-foreground/5"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-panel-foreground/80" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="block truncate text-xs text-panel-foreground/60">{detail}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-panel-foreground/50 transition group-hover:text-panel-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
