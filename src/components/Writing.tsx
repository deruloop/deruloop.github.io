import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getAllArticles } from "@/lib/articles";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

/** The three newest published articles. */
const Writing = () => {
  const latest = getAllArticles()
    .filter((article) => article.status !== "coming-soon")
    .slice(0, 3);

  if (latest.length === 0) return null;

  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Writing</p>
            <h2 id="writing-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Latest articles
            </h2>
          </div>
          <Link
            to="/articles"
            className="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            All articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
          {latest.map((article) => (
            <li key={article.slug}>
              <Link
                to={`/articles/${article.slug}`}
                className="group flex h-full flex-col rounded-[1.75rem] border border-border/80 bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-large"
              >
                <time dateTime={article.date} className="text-xs font-medium text-muted-foreground">
                  {formatDate(article.date)}
                </time>
                <h3 className="mt-3 text-balance text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="mt-2 line-clamp-3 flex-1 text-pretty text-[15px] leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                )}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                  Read
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/articles"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:hidden"
        >
          All articles
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
};

export default Writing;
