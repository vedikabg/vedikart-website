import { Link } from "@tanstack/react-router";
import { artAlt } from "@/components/site/Art";
import { availableNow, pick, type Artwork } from "@/data/artworks";
import { img, imageSize } from "@/lib/images";

/** Curated home-page selection; the featured hero is skipped to avoid repetition. */
export const homeSlugs = [
  "sunset-tide",
  "the-light-i-almost-missed",
  "coffee-between-continents",
  "cascade",
  "lakeside-banyan",
  "leaf-canopy",
  "jetty-at-sunset",
  "stag-in-the-mist",
];

export function homeSelection(heroSlug: string, exclude: readonly string[] = []): Artwork[] {
  return pick(homeSlugs).filter((a) => a.slug !== heroSlug && !exclude.includes(a.slug));
}

/** Natural-proportion gallery columns; every work is shown whole. */
export function HomeSelection({ heroSlug }: { heroSlug: string }) {
  return (
    <section aria-labelledby="home-selection" className="mx-auto max-w-[1200px] px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
      <h2 id="home-selection" className="mb-8 text-3xl md:mb-12 md:text-4xl">Selected paintings</h2>
      <div className="columns-1 gap-x-8 sm:columns-2 lg:gap-x-16">
        {homeSelection(heroSlug).map((a) => {
          const src = img(a.image);
          return (
            <Link
              key={a.slug}
              to="/work/$slug"
              params={{ slug: a.slug }}
              className="group mb-12 block break-inside-avoid md:mb-16"
            >
              <img
                src={src}
                {...imageSize(src)}
                alt={artAlt(a)}
                loading="lazy"
                className="block h-auto w-full shadow-mat transition-opacity duration-300 group-hover:opacity-90"
              />
              <h3 className="mt-4 font-display text-xl italic leading-snug text-foreground">{a.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{[a.medium, a.size, a.year].filter(Boolean).join(" · ")}</p>
              {availableNow.includes(a.slug) ? <p className="mt-1 text-xs text-accent">Available now</p> : null}
            </Link>
          );
        })}
      </div>
      <div className="mt-6 text-center">
        <Link
          to="/work"
          className="inline-flex min-h-11 items-center border-b border-foreground text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Explore the full portfolio →
        </Link>
      </div>
    </section>
  );
}
