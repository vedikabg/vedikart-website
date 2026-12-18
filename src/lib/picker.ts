import { visibleArtworks, moods, type Artwork, type Mood } from "@/data/artworks";

export type Space = "living" | "bedroom" | "office" | "gift";
export type Budget = "under200" | "200to400" | "400plus";
export interface PickerChoice { mood?: Mood; space?: Space; budget?: Budget }

/** Parse "100 × 70 cm" → [100, 70]; null when unknown. */
export function parseSizeCm(size: string | null): [number, number] | null {
  if (!size) return null;
  const m = size.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

/** Budget uses real prices; "price on request" works only count as €400+. */
export function matchesBudget(a: Pick<Artwork, "price">, b: Budget): boolean {
  if (a.price == null) return b === "400plus";
  if (b === "under200") return a.price < 200;
  if (b === "200to400") return a.price >= 200 && a.price < 400;
  return a.price >= 400;
}

export function matchesSpace(a: Artwork, s: Space): boolean {
  const d = parseSizeCm(a.size);
  const longest = d ? Math.max(...d) : 100;
  const mood = moods[a.slug];
  if (s === "living") return longest >= 38;
  if (s === "bedroom") return mood === "calm" || mood === "warm";
  if (s === "office") return longest >= 28 && mood !== "warm";
  return longest <= 30 && a.price != null;
}

/** Up to `n` available works matching every chosen filter. */
export function pickPaintings(list: Artwork[], c: PickerChoice, n = 3): Artwork[] {
  return visibleArtworks(list)
    .filter((a) => a.status === "available")
    .filter((a) => (!c.mood || moods[a.slug] === c.mood) && (!c.space || matchesSpace(a, c.space)) && (!c.budget || matchesBudget(a, c.budget)))
    .slice(0, n);
}
