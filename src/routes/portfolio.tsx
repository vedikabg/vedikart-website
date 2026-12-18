import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GalleryRows, MatImage, PageIntro, artAlt } from "@/components/site/Art";
import { Button } from "@/components/ui/button";
import { visibleArtworks, pick } from "@/data/artworks";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () => seo({ title: "Portfolio", description: "The work, up close — highlights and the complete list of Vedika's paintings and drawings.", path: "/work" }),
  component: Portfolio,
});

const highlights = ["magnolia-nocturne", "coffee-between-continents", "sunset-tide", "cascade", "cow-and-calf", "stag-in-the-mist", "jetty-at-sunset", "river-through-pines", "garden-path", "unbound"];

function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const list = pick(highlights);
  const [cur, setCur] = useState(0);
  const go = (i: number) => {
    const el = ref.current;
    const n = Math.max(0, Math.min(list.length - 1, i));
    const child = el?.children[n] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  };
  const scroll = (d: number) => go(cur + d);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    let best = 0, dist = Infinity;
    kids.forEach((k, i) => { const d = Math.abs(k.offsetLeft - el.offsetLeft - el.scrollLeft); if (d < dist) { dist = d; best = i; } });
    setCur(best);
  };
  return (
    <>
      <PageIntro kicker="Strip view" title="The work, up close." />
      <section aria-label="Highlights" className="relative">
        <div className="mx-auto mb-4 flex max-w-7xl items-center justify-end gap-2 px-5 md:px-8">
          <p className="mr-auto text-sm tabular-nums text-muted-foreground" aria-live="polite">{cur + 1} / {list.length} <span className="ml-3 hidden md:inline">Use ← → keys</span></p>
          <Button variant="outline" size="icon" onClick={() => scroll(-1)} aria-label="Scroll left" title="Scroll left"><ArrowLeft className="size-4" /></Button>
          <Button variant="outline" size="icon" onClick={() => scroll(1)} aria-label="Scroll right" title="Scroll right"><ArrowRight className="size-4" /></Button>
        </div>
        <div
          ref={ref}
          onScroll={onScroll}
          tabIndex={0}
          className="flex snap-x snap-mandatory scroll-px-5 md:scroll-px-8 items-start gap-8 overflow-x-auto px-5 pb-6 md:px-8 cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => { if (e.pointerType === "mouse" && ref.current) drag.current = { x: e.clientX, left: ref.current.scrollLeft }; }}
          onPointerMove={(e) => { if (drag.current && ref.current) ref.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x); }}
          onPointerUp={() => { drag.current = null; }}
          onPointerLeave={() => { drag.current = null; }}
        >
          {list.map((a, i) => (
            <Link key={a.slug} to="/work/$slug" params={{ slug: a.slug }} draggable={false} className="group w-max shrink-0 snap-start [&_img]:pointer-events-none">
              <MatImage src={img(a.image)} alt={artAlt(a)} priority={i < 3} className="w-fit transition-[translate,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-mat-hover" imgClassName="h-[48vh] w-auto max-w-none md:h-[62vh]" />
              <p className="mt-3 font-display text-lg italic">{a.title}</p>
              <p className="text-sm text-muted-foreground">{a.medium} · {a.year}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-[72px] md:px-8 md:py-[120px]">
        <h2 className="text-3xl md:text-4xl">Full list</h2>
        <GalleryRows works={visibleArtworks().sort((x, y) => y.year - x.year)} className="mt-12" />
      </section>
    </>
  );
}
