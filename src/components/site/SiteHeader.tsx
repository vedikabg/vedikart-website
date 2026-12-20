import { Link } from "@tanstack/react-router";
import { nav } from "@/data/site";
import { Logo } from "./Logo";

const linkClass = "inline-flex min-h-11 items-center border-b border-transparent text-foreground/80 transition-colors hover:text-foreground";
const activeClass = "!border-foreground text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-0 px-5 pt-2 sm:h-20 sm:flex-row sm:gap-6 sm:pt-0 md:h-24 md:px-8">
        <Link to="/" className="inline-flex min-h-11 items-center whitespace-nowrap" aria-label="Vedikart Studio — home">
          <Logo className="w-[172px] md:w-[203px]" />
        </Link>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex items-center justify-center gap-5 text-sm min-[375px]:gap-7 sm:justify-end sm:gap-8 md:gap-10">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkClass} activeOptions={{ exact: n.to === "/" }} activeProps={{ className: activeClass }}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
