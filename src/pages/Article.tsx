import { useParams, useNavigate } from "react-router-dom";
import { getArticleBySlug } from "@/lib/articles";
import SiteHeader from "@/components/SiteHeader";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Download, Tag } from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState, ReactNode, CSSProperties, isValidElement, Children } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import type { Components } from "react-markdown";
import MermaidDiagram from "@/components/MermaidDiagram";
import remarkFigureCaptions from "@/lib/remarkFigureCaptions";
import { Article as ArticleData } from "@/lib/articles";
import { contactLinks, isExternal, spansRow } from "@/lib/contacts";

const codeTheme: Record<string, CSSProperties> = {
  'pre[class*="language-"]': {
    background: "transparent",
    color: "hsl(36 52% 91%)", // cream (default text)
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: "0.875rem",
    lineHeight: "1.6",
    margin: 0,
    padding: 0,
    whiteSpace: "pre",
  },
  'code[class*="language-"]': {
    background: "transparent",
    color: "hsl(36 52% 91%)",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },
  comment: { color: "hsl(24 15% 55%)", fontStyle: "italic" },
  prolog: { color: "hsl(24 15% 55%)" },
  doctype: { color: "hsl(24 15% 55%)" },
  cdata: { color: "hsl(24 15% 55%)" },
  punctuation: { color: "hsl(36 30% 75%)" },
  property: { color: "hsl(40 59% 71%)" }, // accent-highlight
  tag: { color: "hsl(40 59% 71%)" },
  boolean: { color: "hsl(39 78% 60%)" }, // gold lighter
  number: { color: "hsl(39 78% 60%)" },
  constant: { color: "hsl(39 78% 60%)" },
  symbol: { color: "hsl(39 78% 60%)" },
  selector: { color: "hsl(40 59% 71%)" },
  "attr-name": { color: "hsl(40 59% 71%)" },
  string: { color: "hsl(24 50% 78%)" }, // warm taupe-cream
  char: { color: "hsl(24 50% 78%)" },
  builtin: { color: "hsl(40 70% 65%)" },
  inserted: { color: "hsl(40 70% 65%)" },
  operator: { color: "hsl(36 30% 75%)" },
  entity: { color: "hsl(36 30% 75%)", cursor: "help" },
  url: { color: "hsl(40 59% 71%)" },
  variable: { color: "hsl(36 52% 91%)" },
  atrule: { color: "hsl(39 78% 60%)" },
  "attr-value": { color: "hsl(24 50% 78%)" },
  function: { color: "hsl(39 78% 56%)" }, // accent gold
  "class-name": { color: "hsl(40 59% 78%)" },
  keyword: { color: "hsl(39 78% 56%)", fontWeight: "600" }, // accent gold, bold
  regex: { color: "hsl(24 50% 78%)" },
  important: { color: "hsl(39 78% 56%)", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

interface Heading {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getTextContent(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getTextContent).join("");
  if (isValidElement(node)) {
    return getTextContent(node.props.children);
  }
  return "";
}

// Only chapters (##) become pills in the bottom jumper; subsections (###) stay
// in the text, linkable by id, without crowding the bar.
function extractHeadings(markdown: string): Heading[] {
  const lines = markdown.split("\n");
  const headings: Heading[] = [];
  for (const line of lines) {
    const match = line.match(/^(##)\s+(.+)$/);
    if (match) {
      const text = match[2].trim();
      headings.push({ id: slugify(text), text, level: match[1].length });
    }
  }
  return headings;
}

const SITE_URL = "https://deruloop.dev";

// Articles end with blank `&nbsp;` lines so the last heading can scroll up to
// the chapter jumper. The page splits them off to put the download box between
// the text and that space, and the downloaded file leaves them out.
const TRAILING_SPACE = /(?:\s*&nbsp;)+\s*$/;

// The article as one self-contained Markdown file: a header that says where it
// comes from, and image paths made absolute so they resolve outside the site.
function downloadMarkdown(article: ArticleData) {
  const date = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const header = [
    `# ${article.title}`,
    "",
    `Cristiano Calicchia, ${date}. Published at ${SITE_URL}/articles/${article.slug}`,
    "",
  ].join("\n");
  const body = article.content.replace(TRAILING_SPACE, "").replace(/\]\(\/(?!\/)/g, `](${SITE_URL}/`);
  const url = URL.createObjectURL(new Blob([`${header}\n${body}\n`], { type: "text/markdown" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${article.slug}.md`;
  link.click();
  URL.revokeObjectURL(url);
}

// Tables in articles that opt in with `figures: true`: a scroll wrapper for
// narrow screens and the site's own borders and header.
const tableComponents: Components = {
  table: ({ children }) => (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="whitespace-nowrap border-b border-border bg-muted/60 px-3 py-2 font-semibold text-foreground">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border/60 px-3 py-2 align-top text-foreground/80">{children}</td>
  ),
};

// Defined once at module level: rebuilding these on every render would give
// react-markdown new component types, remounting every code block and diagram
// each time the active heading changes while scrolling.
const markdownComponents: Components = {
  h1: ({ children, ...props }) => (
    <h1
      {...props}
      className="text-center text-5xl sm:text-6xl font-bold italic text-accent my-12 tracking-tight"
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => {
    const id = slugify(getTextContent(children));
    return <h2 id={id} className="scroll-mt-20 text-3xl font-bold mt-12 mb-4" {...props}>{children}</h2>;
  },
  h3: ({ children, ...props }) => {
    const id = slugify(getTextContent(children));
    return <h3 id={id} className="scroll-mt-20 text-2xl font-bold mt-8 mb-3" {...props}>{children}</h3>;
  },
  a: ({ children, ...props }) => (
    <a
      {...props}
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-accent font-bold no-underline hover:underline"
    >
      {children}
    </a>
  ),
  p: ({ children, ...props }) => {
    if (props.className === "figure-caption") {
      return (
        <p className="-mt-2 mb-8 text-center text-sm leading-relaxed text-muted-foreground [&_em]:not-italic">
          {children}
        </p>
      );
    }
    const text = getTextContent(children).trim();
    if (text === "CLEAR_FLOAT") {
      return <div className="clear-both" />;
    }

    const childNodes = Children.toArray(children);
    if (childNodes.length === 1 && isValidElement(childNodes[0])) {
      const onlyChild = childNodes[0];
      const href = typeof onlyChild.props.href === "string" ? onlyChild.props.href : "";
      if (href.toLowerCase().endsWith(".mp4")) {
        return (
          <div className="my-6">
            {/* The poster is the same path with .jpg; a tall phone recording is capped
                like the article's images instead of filling the column. */}
            <video
              src={href}
              poster={href.replace(/\.mp4$/i, ".jpg")}
              controls
              playsInline
              preload="metadata"
              className="mx-auto block h-auto max-h-[40rem] w-auto max-w-full rounded-2xl border border-border/60 shadow-medium bg-card"
            />
          </div>
        );
      }
    }

    return <p {...props}>{children}</p>;
  },
  img: ({ alt, ...props }) => {
    const normalizedAlt = (alt || "").toLowerCase();
    const isComponentDemo = normalizedAlt.includes("component demo");
    const isCurrentTrip = normalizedAlt.includes("current trip");
    const isMacOSDemo = normalizedAlt.includes("macos demo");
    const isiOSDemo = normalizedAlt.includes("ios demo");
    return (
      <img
        alt={alt}
        {...props}
        className={
          isComponentDemo
            ? "!w-auto max-w-[12rem] sm:max-w-[14rem] md:max-w-[16rem]"
            : isCurrentTrip
            ? "!w-auto max-w-[8.5rem] sm:max-w-[10rem] md:max-w-[11rem] lg:max-w-[15rem] md:float-left md:mr-6 md:mb-4"
            : isMacOSDemo
              ? "!max-w-full w-full"
              : isiOSDemo
                ? "!w-auto max-w-[14rem] sm:max-w-[16rem] md:max-w-[18rem]"
                : undefined
        }
      />
    );
  },
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || "");
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-primary text-primary-foreground dark:bg-muted dark:text-foreground px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
          {children}
        </code>
      );
    }
    const language = match?.[1] || "swift";
    if (language === "mermaid") {
      return <MermaidDiagram code={String(children).replace(/\n$/, "")} />;
    }
    if (language === "battery") {
      const items = String(children)
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      const columns = Math.max(items.length, 1);

      return (
        <div className="my-6 flex justify-center">
          <div className="relative w-full max-w-2xl">
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-3 h-10 bg-border rounded-r-md" />
            <div
              className="grid gap-1.5 p-2.5 border border-border rounded-xl bg-card shadow-medium"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
              {items.map((label, idx) => (
                <div
                  key={`${idx}-${label}`}
                  className="flex items-center justify-center text-center px-2 py-3 rounded-lg border border-border bg-muted/40"
                >
                  <span className="text-[11px] sm:text-xs font-semibold text-foreground leading-snug">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    return (
      <SyntaxHighlighter
        language={language}
        style={codeTheme}
        PreTag="pre"
        customStyle={{
          background: "hsl(var(--code-background))",
          color: "hsl(36 52% 91%)",
          padding: "1rem",
          borderRadius: "0.5rem",
          border: "1px solid hsl(var(--border))",
          overflowX: "auto",
          margin: "1.25rem 0",
        }}
        codeTagProps={{ className: "text-sm font-mono" }}
      >
        {String(children).replace(/\n$/, "")}
      </SyntaxHighlighter>
    );
  },
};

const enhancedComponents: Components = { ...markdownComponents, ...tableComponents };

// The article body only re-renders when the article itself changes.
const ArticleBody = memo(({ content, enhanced }: { content: string; enhanced: boolean }) => (
  <ReactMarkdown
    remarkPlugins={enhanced ? [remarkGfm, remarkFigureCaptions] : [remarkGfm]}
    components={enhanced ? enhancedComponents : markdownComponents}
  >
    {content}
  </ReactMarkdown>
));

const Article = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = getArticleBySlug(slug || "");
  const [activeId, setActiveId] = useState<string>("");

  const headings = useMemo(
    () => (article ? extractHeadings(article.content) : []),
    [article]
  );

  const paragraphNavRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const ids = headings.map((h) => h.id);
      let currentId = ids[0] || "";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Pick the last heading whose top is above 30% of the viewport
          if (rect.top <= window.innerHeight * 0.3) {
            currentId = id;
          } else {
            break;
          }
        }
      }

      setActiveId(currentId);
    };

    // Initial check after DOM renders
    const timeout = setTimeout(handleScroll, 200);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [headings]);

  useEffect(() => {
    if (!activeId) return;
    const container = paragraphNavRef.current;
    if (!container) return;

    const activeButton = container.querySelector<HTMLButtonElement>(`button[data-id="${activeId}"]`);
    if (!activeButton) return;
    activeButton.scrollIntoView({ block: "nearest", inline: "center" });
  }, [activeId]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Article not found.</p>
      </div>
    );
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  const trailingSpace = article.content.match(TRAILING_SPACE)?.[0];
  const body = trailingSpace ? article.content.slice(0, -trailingSpace.length) : article.content;

  return (
    <div className="min-h-screen bg-background">
      {/* Not sticky: the article has its own bar of sections at the bottom. */}
      <SiteHeader sticky={false} />

      <div className="container mx-auto px-5 pt-6 pb-16 max-w-3xl">
        <button
          onClick={() => navigate("/articles")}
          className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </button>

        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(article.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          {article.tags.length > 0 && (
            <span className="flex items-center gap-1">
              <Tag className="h-3.5 w-3.5" />
              {article.tags.join(", ")}
            </span>
          )}
        </div>

        {(article.collection || article.track) && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {article.collection && (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                {article.collection}
              </span>
            )}
            {article.track && (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                {article.track}
              </span>
            )}
          </div>
        )}

        <h1 className="text-4xl font-bold mb-8">{article.title}</h1>

        <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:text-foreground prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-foreground/80 prose-strong:text-foreground prose-a:text-accent prose-a:font-bold prose-a:no-underline hover:prose-a:underline prose-code:bg-primary prose-code:text-primary-foreground dark:prose-code:bg-muted dark:prose-code:text-foreground prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[hsl(var(--code-background))] prose-pre:text-[hsl(36_52%_91%)] prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:overflow-x-auto prose-img:rounded-2xl prose-img:border prose-img:border-border/60 prose-img:shadow-medium prose-img:my-6 prose-img:mx-auto prose-img:max-w-sm sm:prose-img:max-w-lg prose-img:w-auto prose-img:max-h-[40rem] prose-img:bg-card prose-img:p-2 sm:prose-img:p-3">
          <ArticleBody content={body} enhanced={article.figures ?? false} />
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-medium sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground/80">
            The whole article as one Markdown file, ready to hand to an AI assistant.
          </p>
          <button
            onClick={() => downloadMarkdown(article)}
            className="flex flex-shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            Download .md
          </button>
        </div>

        <div className="mt-6 rounded-2xl border border-border/60 bg-card p-6 shadow-medium">
          <p className="mb-4 text-sm text-foreground/80">
            Follow me to get the latest news and articles.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {contactLinks.map(({ label, detail, href, icon: Icon }, i) => (
              <a
                key={label}
                href={href}
                {...(isExternal(href) && { target: "_blank", rel: "noopener noreferrer" })}
                className={`group flex items-center gap-3 ${spansRow(i) ? "sm:col-span-2" : ""} rounded-lg border-2 border-border p-3 transition-all duration-300 hover:border-primary hover:shadow-medium`}
              >
                <Icon className="h-5 w-5 flex-shrink-0 text-primary" />
                <div className="min-w-0 text-left">
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="truncate text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                    {detail}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {trailingSpace && (
          <div className="prose dark:prose-invert max-w-none">
            <ArticleBody content={trailingSpace} enhanced={false} />
          </div>
        )}
      </div>

      {/* Bottom paragraph nav */}
      {headings.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-md border-t border-border z-40">
          <div className="w-full px-4">
            <div ref={paragraphNavRef} className="flex flex-nowrap items-center gap-1 py-2 overflow-x-auto">
              {headings.map((h) => (
                <button
                  key={h.id}
                  onClick={() => scrollTo(h.id)}
                  data-id={h.id}
                  className={`flex-shrink-0 min-w-[9.5rem] max-w-[70vw] sm:min-w-0 sm:max-w-none px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all duration-200 truncate ${
                    activeId === h.id
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {h.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Article;
