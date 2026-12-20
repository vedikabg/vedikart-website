import { imageDimensions } from "@/data/image-dimensions";
import { featuredSlug, visibleArtworks, type Artwork } from "@/data/artworks";

export type Orientation = "landscape" | "portrait" | "square";

export function imageRatio(imageKey: string): number {
  const d = imageDimensions[imageKey];
  return d ? d.width / d.height : 1;
}

export function orientationOf(ratio: number): Orientation {
  if (ratio > 1.15) return "landscape";
  if (ratio < 0.87) return "portrait";
  return "square";
}

export function getOrientation(a: Pick<Artwork, "image">): Orientation {
  return orientationOf(imageRatio(a.image));
}

/** Split n items into rows of at most `size`, never leaving a single orphan when it can be avoided. */
export function chunkSizes(n: number, size: number): number[] {
  if (n <= 0) return [];
  const rows = Math.ceil(n / size);
  const base = Math.floor(n / rows);
  const extra = n % rows;
  return Array.from({ length: rows }, (_, i) => base + (i < extra ? 1 : 0));
}

export type GalleryGroup<T> = { kind: "landscape" | "upright"; rows: T[][]; perRow: number };

/** Landscapes together (2 per row), then portraits + squares (3 per row); input order kept inside each group. */
export function groupRows<T extends Pick<Artwork, "image">>(works: T[]): GalleryGroup<T>[] {
  const land = works.filter((w) => getOrientation(w) === "landscape");
  const up = works.filter((w) => getOrientation(w) !== "landscape");
  const out: GalleryGroup<T>[] = [];
  for (const [kind, list, perRow] of [["landscape", land, 2], ["upright", up, 3]] as const) {
    if (!list.length) continue;
    const rows: T[][] = [];
    let i = 0;
    for (const s of chunkSizes(list.length, perRow)) { rows.push(list.slice(i, i + s)); i += s; }
    out.push({ kind, rows, perRow });
  }
  return out;
}

/** Give other paintings the opening gallery positions; keep the homepage feature in the portfolio. */
export function portfolioWorks(works: Artwork[] = visibleArtworks()) {
  const visible = visibleArtworks(works).filter((a) => a.status !== "archive");
  return [...visible.filter((a) => a.slug !== featuredSlug), ...visible.filter((a) => a.slug === featuredSlug)];
}

/** Follow the same order as the unfiltered public portfolio, excluding hidden or archived works. */
export function portfolioNeighbours(slug: string, works: Artwork[] = visibleArtworks()) {
  const ordered = groupRows(portfolioWorks(works)).flatMap((g) => g.rows.flat());
  const index = ordered.findIndex((a) => a.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return { previous: ordered[index - 1], next: ordered[index + 1] };
}
