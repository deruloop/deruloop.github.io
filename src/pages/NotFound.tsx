import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-5 pb-24 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">This page doesn't exist.</h1>
        <p className="mt-3 text-muted-foreground">The link may be old, or the address has a typo.</p>
        <Link
          to="/"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary-hover"
        >
          Back to the home page
        </Link>
      </main>
    </div>
  );
};

export default NotFound;
