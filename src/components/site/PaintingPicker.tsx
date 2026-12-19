import { useState } from "react";
import { GalleryRows } from "@/components/site/Art";
import { visibleArtworks, moods, type Artwork, type Mood } from "@/data/artworks";
import { getOrientation } from "@/lib/gallery";
import { matchesBudget, matchesSpace, pickPaintings, type PickerChoice, type Space } from "@/lib/picker";
import { cn } from "@/lib/utils";

const MOODS: [Mood, string][] = [["calm", "Calm"], ["warm", "Warm"], ["dramatic", "Dramatic"]];
const SPACES: [Space, string][] = [["living", "Living room"], ["bedroom", "Bedroom"], ["office", "Office"], ["gift", "Gift"]];

function Row<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T | undefined; onChange: (v: T | undefined) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="kicker w-20 shrink-0">{label}</span>
      {options.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(value === v ? undefined : v)}
          className={cn("inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors", value === v ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground/60 hover:bg-muted")}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function PaintingPicker({ title = "Find a painting for you" }: { title?: string }) {
  const [c, setC] = useState<PickerChoice>({});
  const set = <K extends keyof PickerChoice>(k: K, v: PickerChoice[K]) => setC((p) => { const n = { ...p }; if (v) n[k] = v; else delete n[k]; return n; });
  const exact = pickPaintings(visibleArtworks(), c, 12);
  const isExact = exact.length > 0;
  const pool = isExact ? exact : closest(c);
  const results = sameShape(pool);
  const any = Object.keys(c).length > 0;
  return (
    <section aria-label={title} className="border border-border bg-card/60 p-5 md:p-8">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">Tap a few. The picks change instantly.</p>
      <div className="mt-6 space-y-3">
        <Row label="Mood" options={MOODS} value={c.mood} onChange={(v) => set("mood", v)} />
        <Row label="Space" options={SPACES} value={c.space} onChange={(v) => set("space", v)} />
      </div>
      {any ? <button type="button" onClick={() => setC({})} className="mt-4 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Clear</button> : null}
      <div className="mt-8" aria-live="polite">
        {!isExact ? <p className="mb-6 text-sm text-muted-foreground">No exact match, so here are the closest.</p> : null}
        <GalleryRows works={results} group={false} landscapeHeight={220} uprightHeight={220} />
      </div>
    </section>
  );
}

/** Works scored by how many chosen filters they meet (used when nothing matches all). */
function closest(c: PickerChoice): Artwork[] {
  const score = (a: Artwork) => (c.mood && moods[a.slug] === c.mood ? 1 : 0) + (c.space && matchesSpace(a, c.space) ? 1 : 0) + (c.budget && matchesBudget(a, c.budget) ? 1 : 0);
  return visibleArtworks().filter((a) => a.status === "available").map((a) => [a, score(a)] as const).sort((x, y) => y[1] - x[1]).map(([a]) => a);
}

/** Up to 3 results of one shape so the row has equal heights: landscapes together, uprights together. */
function sameShape(list: Artwork[]): Artwork[] {
  const first = list[0];
  if (!first) return [];
  const wide = getOrientation(first) === "landscape";
  return list.filter((a) => (getOrientation(a) === "landscape") === wide).slice(0, wide ? 2 : 3);
}
