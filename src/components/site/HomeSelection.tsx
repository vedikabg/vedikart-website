import { Link } from "@tanstack/react-router";
import { artAlt } from "@/components/site/Art";
import { pick, type Artwork } from "@/data/artworks";
import { img, imageSize } from "@/lib/images";

/** Curated home-page selection: available-now paintings first, then strong others. The hero is skipped. */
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

export function homeSelection(heroSlug: string): Artwork[] {
  return pick(homeSlugs).filter((a) => a.slug !== heroSlug);
}

/** Masonry columns, natural ratios, never cropped. */
export function HomeSelection({ heroSlug }: { heroSlug: string }) {
  return (
    <section aria-labelledby="home-selection" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
      <h2 id="home-selection" className="sr-only">A few paintings</h2>
      <div className="columns-2 gap-x-4 md:columns-3 md:gap-x-6 lg:columns-4">
        {homeSelection(heroSlug).map((a) => (
          <Link
            key={a.slug}
            to="/work/$slug"
            params={{ slug: a.slug }}
            className="group mb-4 block break-inside-avoid md:mb-6"
          >
            <img
              src={img(a.image)}
              {...imageSize(img(a.image))}
              alt={artAlt(a)}
              loading="lazy"
              className="w-full transition-opacity duration-300 group-hover:opacity-90"
            />
            <p className="mt-2 text-[0.8rem] font-medium leading-snug text-foreground">{a.title}</p>
            <p className="text-xs uppercase tracking-[0.1em] text-muted-foreground">{a.medium ?? a.category}</p>
          </Link>
        ))}
      </div>
      <div className="mt-14 text-center">
        <Link
          to="/work"
          className="inline-flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.18em] text-foreground underline-offset-4 hover:underline"
        >
          View all paintings →
        </Link>
      </div>
    </section>
  );
}
