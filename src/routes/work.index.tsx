import { createFileRoute, Link } from "@tanstack/react-router";
import { GalleryRows } from "@/components/site/Art";
import { visibleArtworks } from "@/data/artworks";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const MEDIUMS = ["All", "Watercolour", "Oil", "Acrylic", "Coloured Pencil", "Charcoal"] as const;

type Search = { medium?: string };

export const Route = createFileRoute("/work/")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof s["medium"] === "string" && MEDIUMS.some((m) => m === s["medium"])) out.medium = s["medium"];
    return out;
  },
  head: () => seo({ title: "Painting Portfolio | Vedika, Dresden", fullTitle: true, description: "Explore my paintings and drawings in watercolour, oil, acrylic, coloured pencil and charcoal.", path: "/work" }),
  component: Work,
});

function Chip({ active, children, search }: { active: boolean; children: string; search: (p: Search) => Search }) {
  return (
    <Link
      from="/work/"
      to="."
      search={search}
      activeOptions={{ exact: true, includeSearch: true }}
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
    (a) => a.status !== "archive" && (medium === "All" || a.category === medium),
  );
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-10 md:px-8 md:pt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-6">
        <h1 className="text-4xl md:text-5xl">Portfolio</h1>
        <Link to="/collections" className="link-arrow inline-flex min-h-11 items-center">Explore by collection →</Link>
      </div>
      <div className="flex flex-col gap-2 border-y border-border py-2 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by medium" className="flex flex-wrap gap-x-5 gap-y-0">
          {MEDIUMS.map((m) => (
            <Chip key={m} active={medium === m} search={(p) => { const n = { ...p }; if (m === "All") delete n.medium; else n.medium = m; return n; }}>{m}</Chip>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? "work" : "works"}</p>
      </div>
      <GalleryRows works={list} titleAs="h2" priorityCount={3} className="mt-10" />
      {list.length === 0 ? <p className="py-20 text-center text-muted-foreground">No works match these filters.</p> : null}
    </section>
  );
}
