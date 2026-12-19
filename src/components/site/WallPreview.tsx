import type { Artwork } from "@/data/artworks";
import { imageRatio } from "@/lib/gallery";
import { img } from "@/lib/images";
import { parseSizeCm } from "@/lib/picker";

/** Painting at true scale (cm) on a plain wall beside a 75 cm-wide sofa. Image keeps its own ratio. */
export function WallPreview({ a }: { a: Artwork }) {
  const d = parseSizeCm(a.size);
  if (!d) return null;
  const r = imageRatio(a.image);
  const w = r >= 1 ? Math.max(...d) : Math.min(...d);
  const h = w / r;
  const W = Math.max(240, w + 120), H = 250, floor = 230;
  const sofaX = W / 2 - 37.5, sofaTop = floor - 80;
  const px = W / 2 - w / 2, py = Math.min(sofaTop - 20 - h, 85 - h / 2);
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`${a.title} (${a.size}) shown at scale above a 75 cm sofa`}>
        <rect width={W} height={floor} className="fill-blush" />
        <rect y={floor} width={W} height={H - floor} className="fill-muted" />
        <rect x={px - 1.5} y={py - 1.5} width={w + 3} height={h + 3} className="fill-mat" />
        <image href={img(a.image)} x={px} y={py} width={w} height={h} preserveAspectRatio="none" />
        <g className="fill-foreground/70">
          <rect x={sofaX} y={sofaTop + 25} width={75} height={40} rx={4} />
          <rect x={sofaX} y={sofaTop} width={75} height={30} rx={6} />
          <rect x={sofaX + 4} y={floor - 15} width={4} height={15} />
          <rect x={sofaX + 67} y={floor - 15} width={4} height={15} />
        </g>
      </svg>
      {/* Caption as HTML, not SVG text, so it never shrinks below a readable size on phones. */}
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">Sofa 75 cm · painting {a.size}</figcaption>
    </figure>
  );
}
