import { Link } from "@tanstack/react-router";
import { footerNav, site } from "@/data/site";
import { Logo } from "./Logo";

const tap = "inline-flex min-h-11 items-center";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-blush/50">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 md:grid-cols-[1fr_1.7fr] md:gap-10 md:px-8 md:py-14">
        <div className="text-sm">
          <Logo markClassName="h-10 w-10" textClassName="text-2xl" />
          <p className="kicker mt-2">{site.tagline}</p>
          <ul className="mt-4">
            <li><a className={`link-arrow ${tap}`} href={site.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram {site.instagram}</a></li>
            <li><a className={`link-arrow ${tap} [overflow-wrap:anywhere]`} href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <p className="mt-1 text-muted-foreground">Based in {site.location}</p>
        </div>
        <div className="space-y-4 border-t border-border/70 pt-6 md:space-y-3 md:self-center md:border-0 md:pt-0">
          {footerNav.map((row) => (
            <nav key={row.title} aria-label={row.title}>
              <ul className={row.title === "Legal" ? "flex flex-wrap gap-x-5 text-xs text-muted-foreground" : "grid grid-cols-3 gap-x-4 text-sm sm:flex sm:flex-wrap sm:gap-x-6"}>
                {row.links.map((n) => <li key={n.to}><Link to={n.to} className={`${tap} hover:text-accent`}>{n.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border/70">
        <p className="mx-auto max-w-[1200px] px-5 py-5 text-xs text-muted-foreground md:px-8">© 2026 Vedika. All rights reserved.</p>
      </div>
    </footer>
  );
}
