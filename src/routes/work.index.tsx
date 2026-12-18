import { createFileRoute, Link } from "@tanstack/react-router";
import { GalleryRows, PageIntro } from "@/components/site/Art";
import { visibleArtworks } from "@/data/artworks";
import { ShopToggle } from "@/components/site/ShopToggle";
import { PaintingPicker } from "@/components/site/PaintingPicker";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const MEDIUMS = ["All", "Watercolour", "Oil", "Acrylic", "Coloured Pencil", "Charcoal"] as const;

type Search = { medium?: string };

export const Route = createFileRoute("/work/")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof s["medium"] === "string") out.medium = s["medium"];
    return out;
  },
  head: () => seo({ title: "Original Paintings for Enquiry | Vedika, Dresden", fullTitle: true, description: "Browse original paintings in watercolour, oil, acrylic and charcoal by Vedika, an artist in Dresden. Enquire about any painting.", path: "/work" }),
  component: Work,
});

function Chip({ active, children, search }: { active: boolean; children: string; search: (p: Search) => Search }) {
  return (
    <Link
      from="/work/"
      to="."
      search={search}
      aria-current={active ? "true" : undefined}
      className={cn("inline-flex min-h-11 items-center px-1 text-sm underline-offset-[6px] transition-colors", active ? "text-foreground underline decoration-accent decoration-2" : "text-muted-foreground hover:text-foreground")}
    >
      {children}
    </Link>
  );
}

function Work() {
  const { medium = "All" } = Route.useSearch();
  const list = visibleArtworks().filter(
    (a) =>
      a.status !== "archive" &&
      (medium === "All" || a.category === medium),
  );
  return (
    <>
      <PageIntro kicker="Paintings and prints" title="Paintings">Every original ships with a certificate of authenticity.</PageIntro>
      <ShopToggle active="originals" />
      <details className="group mx-auto mb-12 max-w-5xl px-5 md:px-8">
        <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 border border-foreground/30 px-5 text-sm hover:border-foreground">
          Not sure where to start? Help me choose <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
        </summary>
        <div className="mt-8"><PaintingPicker /></div>
      </details>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col gap-4 border-y border-border py-5 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by medium" className="flex flex-wrap gap-x-5 gap-y-2">
            {MEDIUMS.map((m) => (
              <Chip key={m} active={medium === m} search={(p) => { const n = { ...p }; if (m === "All") delete n.medium; else n.medium = m; return n; }}>{m}</Chip>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? "work" : "works"}</p>
        <GalleryRows works={list} priorityCount={3} className="mt-10" />
        {list.length === 0 ? <p className="py-20 text-center text-muted-foreground">No works match these filters.</p> : null}
      </div>
    </>
  );
}
