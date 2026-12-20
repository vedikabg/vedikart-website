import { createFileRoute, Link } from "@tanstack/react-router";
import { artAlt } from "@/components/site/Art";
import { studioSocialLinks } from "@/data/site";
import { availableNow, featuredSlug, getArtwork, visibleArtworks } from "@/data/artworks";
import { img, imageSize } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ title: "Vedika — Paintings from Dresden | Vedikart Studio", fullTitle: true, description: "Explore my portfolio of watercolour, oil and acrylic paintings and drawings. Original works, prints and commissions by enquiry.", path: "/" }),
  component: Home,
});

const textLink = "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline-offset-8 hover:underline";

function Home() {
  const hero = getArtwork(featuredSlug) ?? visibleArtworks()[0];
  if (!hero) return null;
  const src = img(hero.image);
  return (
    <>
      <h1 className="sr-only">Vedika — original paintings from Dresden</h1>

      {/* A gallery wall, not a storefront: one painting shown whole. */}
      <section aria-label="Featured painting" className="mx-auto max-w-[1200px] px-5 pt-5 md:px-8 md:pt-10">
        <figure>
          <Link to="/work/$slug" params={{ slug: hero.slug }} className="group mx-auto block w-fit max-w-full" aria-label={`View ${hero.title}`}>
            <img
              src={src}
              {...imageSize(src)}
              alt={artAlt(hero)}
              loading="eager"
              fetchPriority="high"
              className="mx-auto block h-auto max-h-[69vh] max-h-[69dvh] w-auto max-w-full bg-muted shadow-mat transition-opacity duration-300 group-hover:opacity-95"
            />
          </Link>
          <figcaption className="mx-auto mt-5 flex max-w-[850px] flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-border pb-5">
            <div>
              <p className="font-display text-2xl italic leading-snug">{hero.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{[hero.medium, hero.size, hero.year].filter(Boolean).join(" · ")}</p>
              {availableNow.includes(hero.slug) ? <p className="mt-1 text-xs text-accent">Available now</p> : null}
            </div>
            <nav aria-label="Explore the studio" className="flex flex-wrap items-center gap-x-5 gap-y-0 sm:justify-end">
              <Link to="/work" className={textLink}>See all paintings →</Link>
              <Link to="/prints" className={textLink}>Prints</Link>
              <Link to="/commissions" className={textLink}>Commissions</Link>
            </nav>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="follow-studio" className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="mx-auto flex max-w-[850px] flex-col items-start gap-4 py-8 sm:flex-row sm:items-center sm:justify-between md:py-12">
          <h2 id="follow-studio" className="text-2xl">Follow the studio</h2>
          <nav aria-label="Social media" className="flex flex-wrap gap-3">
            {studioSocialLinks.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-foreground/30 px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section aria-labelledby="studio-links" className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid items-center gap-8 border-t border-border pt-12 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-16 md:pt-16">
          <Link to="/about" className="mx-auto block w-full max-w-full" aria-label="About Vedika">
            <img
              src={img("vedika-painting-process")}
              {...imageSize(img("vedika-painting-process"))}
              alt="Vedika painting in her studio beside her palette, brushes and flowers"
              loading="lazy"
              className="block h-auto w-full max-w-full"
            />
          </Link>
          <div className="text-center sm:text-left">
            <h2 id="studio-links" className="text-3xl md:text-4xl">From the studio</h2>
            <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-1 sm:justify-start">
              <Link to="/about" className={textLink}>About me →</Link>
              <Link to="/journal" className={textLink}>Read my journal →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
