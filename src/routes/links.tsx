import { createFileRoute, Link } from "@tanstack/react-router";
import { MatImage } from "@/components/site/Art";
import { getArtwork } from "@/data/artworks";
import { site } from "@/data/site";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";
import { Logo } from "@/components/site/Logo";

// Landing page for the Instagram bio link: one painting, a few big buttons, nothing else.
export const Route = createFileRoute("/links")({
  head: () =>
    seo({
      title: "Vedika | Paintings, prints and commissions",
      fullTitle: true,
      description: "Original paintings, prints and commissions by Vedika, an artist living in Dresden.",
      path: "/links",
    }),
  component: Links,
});

const latestSlug = "the-light-i-almost-missed";

function Big({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="flex min-h-14 w-full items-center justify-center border border-foreground px-5 text-center text-base transition-colors hover:bg-foreground hover:text-background"
    >
      {children}
    </a>
  );
}

function Links() {
  const latest = getArtwork(latestSlug);
  return (
    <section className="mx-auto max-w-md px-5 pt-10 pb-20">
      <div className="flex justify-center"><Logo markClassName="h-12 w-12" textClassName="text-3xl" /></div>
      <h1 className="mt-3 text-center font-display text-3xl">Hi, I'm Vedika.</h1>
      <p className="mt-2 text-center text-muted-foreground">An artist living in Dresden.</p>
      {latest ? (
        <Link to="/work/$slug" params={{ slug: latest.slug }} className="mt-8 block">
          <MatImage src={img(latest.image)} alt={`${latest.title} by Vedika`} priority />
          <p className="mt-3 text-center font-display text-lg italic">Newest: {latest.title}</p>
        </Link>
      ) : null}
      <nav aria-label="Links" className="mt-8 space-y-3">
        {latest ? (
          <Big href={`/work/${latest.slug}`}>
            See the newest painting
          </Big>
        ) : null}
        <Big href="/work">All paintings</Big>
        <Big href="/commissions">Commission a painting</Big>
        <Big href="/prints">Prints</Big>
        <Big href="/journal">Journal</Big>
        <Big href="/contact">Write to me</Big>
      </nav>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        <a href={`mailto:${site.email}`} className="link-arrow inline-flex min-h-11 items-center">
          {site.email}
        </a>
      </p>
    </section>
  );
}
