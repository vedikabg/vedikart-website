import { visibleArtworks, moods, type Artwork } from "@/data/artworks";
import { getOrientation } from "@/lib/gallery";

const upright = (a: Artwork) => getOrientation(a) !== "landscape";

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const left = a[i]; const right = a[j]; if (left !== undefined && right !== undefined) { a[i] = right; a[j] = left; } }
  return a;
}

/** Up to n other non-archive works sharing one orientation group (current painting's when possible); same mood/collection first, rest random. */
export function pickRelated(list: Artwork[], current: Artwork, n: number, rand: () => number = Math.random): Artwork[] {
  const pool = visibleArtworks(list).filter((a) => a.slug !== current.slug && a.status !== "archive");
  const want = upright(current);
  const same = pool.filter((a) => upright(a) === want);
  const other = pool.filter((a) => upright(a) !== want);
  const group = same.length >= Math.min(n, 2) || same.length >= other.length ? same : other;
  const near = (a: Artwork) => moods[a.slug] === moods[current.slug] || a.collection === current.collection;
  const mixed = shuffle(group, rand);
  return [...mixed.filter(near), ...mixed.filter((a) => !near(a))].slice(0, n);
}
