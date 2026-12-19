import { Link } from "@tanstack/react-router";
import { nav, site } from "@/data/site";

const linkClass = "inline-flex min-h-11 items-center border-b border-transparent text-foreground/80 transition-colors hover:text-foreground";
const activeClass = "!border-foreground text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 md:h-24 md:px-8">
        <Link to="/" className="inline-flex min-h-11 items-center whitespace-nowrap font-logo text-base font-light uppercase tracking-[0.08em] text-foreground min-[360px]:text-lg min-[360px]:tracking-[0.12em] md:text-2xl" aria-label={`${site.wordmark} — home`}>
          {site.wordmark}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            <li>
              <Link to="/" className={linkClass} activeOptions={{ exact: true }} activeProps={{ className: activeClass }}>
                Home
              </Link>
            </li>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkClass} activeProps={{ className: activeClass }}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li><Link to="/contact" className="inline-flex min-h-11 items-center border border-foreground px-4 hover:bg-foreground hover:text-background">Get in touch</Link></li>
          </ul>
        </nav>
        <Link to="/contact" className="inline-flex min-h-11 items-center border border-foreground px-3 text-xs uppercase tracking-[0.14em] lg:hidden">
          Contact
        </Link>
      </div>
      {/* Phones: the few main links stay visible instead of hiding behind a menu button. */}
      <nav aria-label="Main (mobile)" className="border-t border-border/60 lg:hidden">
        <ul className="scroll-fade-x mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto px-5 text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="inline-flex min-h-11 items-center whitespace-nowrap text-foreground/80" activeProps={{ className: "text-foreground underline underline-offset-8" }}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
