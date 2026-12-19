import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Work", path: "/" },
  { label: "Articles", path: "/articles" },
  { label: "Updates", path: "/updates" },
];

/**
 * The bar at the top of the portfolio pages: the logo and my name on the
 * left, the three sections on the right. It sticks to the top and picks up
 * a frosted background once the page scrolls under it.
 */
const SiteHeader = ({ sticky = true }: { sticky?: boolean }) => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!sticky) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sticky]);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header
      className={cn(
        "z-50 w-full border-b transition-colors duration-300",
        sticky ? "sticky top-0" : "relative",
        scrolled
          ? "border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg font-semibold tracking-tight"
          aria-label="Cristiano Calicchia, home"
        >
          <img src="/favicon.svg" alt="" className="h-8 w-8 shrink-0 rounded-[9px] shadow-soft ring-1 ring-black/5" />
          <span className="hidden truncate text-[15px] min-[440px]:inline">Cristiano Calicchia</span>
        </Link>

        <nav aria-label="Sections">
          <ul className="flex items-center rounded-full border border-border/80 bg-card/70 p-1 shadow-soft">
            {tabs.map((tab) => (
              <li key={tab.path}>
                <Link
                  to={tab.path}
                  aria-current={isActive(tab.path) ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 sm:px-4",
                    isActive(tab.path)
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
