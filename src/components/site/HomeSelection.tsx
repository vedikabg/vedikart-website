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

export function homeSelection(heroSlug: string, exclude: readonly string[] = []): Artwork[] {
  return pick(homeSlugs).filter((a) => a.slug !== heroSlug && !exclude.includes(a.slug));
}

/** Masonry columns, natural ratios, never cropped. */
export function HomeSelection({ heroSlug, exclude = [] }: { heroSlug: string; exclude?: readonly string[] }) {
  return (
    <section aria-labelledby="home-selection" className="mx-auto max-w-[1200px] px-5 pb-16 pt-8 md:px-8 md:pb-24">
      <h2 id="home-selection" className="sr-only">A few paintings</h2>
      <div className="columns-1 gap-x-6 sm:columns-2 lg:columns-3">
        {homeSelection(heroSlug, exclude).map((a) => (
          <Link
            key={a.slug}
            to="/work/$slug"
            params={{ slug: a.slug }}
            className="group mb-10 block break-inside-avoid"
          >
            <img
              src={img(a.image)}
              {...imageSize(img(a.image))}
              alt={artAlt(a)}
              loading="lazy"
              className="w-full transition-opacity duration-300 group-hover:opacity-90"
            />
            <p className="mt-3 font-display text-lg italic leading-snug text-foreground">{a.title}</p>
            <p className="text-sm text-muted-foreground">{[a.medium, a.size, a.year].filter(Boolean).join(", ")}</p>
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
