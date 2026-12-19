import { Link } from "react-router-dom";

const SiteFooter = () => (
  <footer className="border-t border-border/70" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
      <p>© {new Date().getFullYear()} Cristiano Calicchia</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <li>
            <Link to="/articles" className="transition-colors hover:text-foreground">
              Articles
            </Link>
          </li>
          <li>
            <Link to="/updates" className="transition-colors hover:text-foreground">
              Updates
            </Link>
          </li>
          <li>
            <a href="https://github.com/deruloop" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;
