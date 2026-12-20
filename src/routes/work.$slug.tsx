import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { pickRelated } from "@/lib/related";
import { ZoomIn } from "lucide-react";
import { GalleryRows, MatImage, artAlt } from "@/components/site/Art";
import { StickyEnquire } from "@/components/site/StickyEnquire";
import { HowBuyingWorks } from "@/components/site/HowBuyingWorks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { visibleArtworks, funFacts, getArtwork, isHiddenArtwork, availableNow } from "@/data/artworks";
import { ReadMore } from "@/components/site/ReadMore";
import { TwoNotebooks } from "@/components/site/TwoNotebooks";
import { getNotebook } from "@/data/notebooks";
import { WallPreview } from "@/components/site/WallPreview";
import { parseSizeCm } from "@/lib/picker";
import { getCollection } from "@/data/collections";
import { visiblePrints } from "@/data/prints";
import { site } from "@/data/site";
import { getOrientation, portfolioNeighbours } from "@/lib/gallery";
import { absoluteUrl, img, imageSize } from "@/lib/images";
import { artworkDescriptionLine } from "@/lib/pricing";
import { jsonLd, paintingDescription, seo } from "@/lib/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    if (isHiddenArtwork(params.slug)) throw redirect({ to: "/work" });
    const a = getArtwork(params.slug);
    if (!a) throw notFound();
    return { slug: a.slug };
  },
  head: ({ loaderData }) => {
    const a = loaderData ? getArtwork(loaderData.slug) : undefined;
    if (!a) return seo({ title: "Work not found", description: "This work could not be found.", path: "/work", noindex: true });
    const path = `/work/${a.slug}`;
    const base = seo({ title: a.title, description: paintingDescription(a), path, image: img(a.image), imageAlt: `${a.title} by Vedika` });
    const image = absoluteUrl(img(a.image), site.siteUrl) ?? img(a.image);
    return {
      ...base,
      scripts: [jsonLd({ "@context": "https://schema.org", "@type": "VisualArtwork", name: a.title, image, url: `${site.siteUrl}${path}`, description: a.description, artMedium: a.medium, dateCreated: String(a.year), creator: { "@type": "Person", name: "Vedika" } })],
    };
  },
  component: Detail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-32 text-center"><h1 className="text-4xl">Work not found</h1><Link to="/work" className="link-arrow mt-6 inline-block">Back to the paintings →</Link></div>
  ),
  errorComponent: () => <div className="px-5 py-32 text-center">This painting could not be loaded. <Link to="/work" className="link-arrow">See all paintings →</Link></div>,
});

const studioPhotos = [
  { image: "vedika-painting-process", caption: "Painting in the studio" },
  { image: "vedika-painting-detail", caption: "Paint up close in the studio" },
  { image: "vedika-studio-wide", caption: "The studio" },
  { image: "vedika-studio-portrait", caption: "Vedika in the studio" },
];

function Detail() {
  const { slug } = Route.useLoaderData();
  const [zoom, setZoom] = useState(false);
  const [scaled, setScaled] = useState(false);
  const [wall, setWall] = useState(false);
  const [proc, setProc] = useState<{ image: string; caption: string } | null>(null);
  const isMobile = useIsMobile();
  const [more, setMore] = useState<ReturnType<typeof visibleArtworks>>([]);
  const [seed, setSeed] = useState(0);
  useEffect(() => {
    const cur = getArtwork(slug);
    if (cur) setMore(pickRelated(visibleArtworks(), cur, isMobile ? 3 : 4));
  }, [slug, isMobile, seed]);
  const a = getArtwork(slug);
  if (!a) throw notFound();
  const col = getCollection(a.collection);
  const print = visiblePrints.find((p) => p.artwork === a.slug);
  const studio = studioPhotos.map((_, i, all) => all[(i + [...a.slug].reduce((h, c) => h + c.charCodeAt(0), 0)) % all.length]!);
  const forSale = availableNow.includes(a.slug);
  const { previous, next } = portfolioNeighbours(a.slug);
  const rows: [string, string][] = [["Year", String(a.year)], ["Medium", a.medium], ...(a.size ? [["Dimensions", a.size] as [string, string]] : []), ["Collection", col?.title ?? "—"]];
  return (
    <>
      <StickyEnquire label={forSale ? "Enquire to buy" : "Enquire about this painting"} />
      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <Link to="/work" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground">← All paintings</Link>
      </div>
      {(() => {
        const wide = getOrientation(a) === "landscape";
        const image = (
          <Button variant="ghost" type="button" onClick={() => setZoom(true)} className="group relative mx-auto block h-auto w-fit max-w-full cursor-zoom-in rounded-none p-0 hover:bg-transparent" aria-label={`Enlarge: ${a.title}`}>
            <MatImage src={img(a.image)} alt={artAlt(a)} priority className="w-fit max-w-full" imgClassName="h-auto max-h-[80vh] max-h-[80dvh] w-auto max-w-full" />
            <span className="absolute bottom-6 right-6 bg-card/90 p-2 shadow-mat"><ZoomIn className="size-5" aria-hidden /></span>
          </Button>
        );
        const facts = (
          <div>
            <p className="kicker">{a.category} · {a.year}</p>
            <h1 className="mt-3 text-4xl italic md:text-5xl">{a.title}</h1>
            <div className="mt-6">
              {forSale ? <p className="mb-3 text-sm text-muted-foreground">Available now</p> : null}
              <Button asChild size="lg" className="w-full rounded-none sm:w-auto">
                <a href="#enquire" onClick={(event) => {
                  event.preventDefault();
                  document.getElementById("enquire")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
                }}>{forSale ? "Enquire to buy" : "Enquire about this painting"}</a>
              </Button>
            </div>
            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 py-3"><dt className="text-muted-foreground">{k}</dt><dd>{k === "Collection" && col ? <Link to="/collections/$slug" params={{ slug: col.slug }} className="link-arrow">{v}</Link> : v}</dd></div>
              ))}
            </dl>
          </div>
        );
        const text = (
          <div>
            <ReadMore className="leading-relaxed text-muted-foreground" short={<><p>{artworkDescriptionLine(a)}</p><p className="font-display text-xl leading-snug text-foreground">{funFacts[a.slug] ?? a.title}.</p></>}>
              <p className="text-foreground">{a.story}</p>
              <p>{a.description}</p>
            </ReadMore>
            {parseSizeCm(a.size) ? <Button variant="outline" type="button" onClick={() => setWall(true)} className="mt-6 rounded-none">See it on a wall</Button> : null}
            {print ? <Link to="/prints" hash={print.slug} className="link-arrow mt-6 inline-block">Enquire about a print →</Link> : null}
          </div>
        );
        return wide ? (
          <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
            <div className="mx-auto max-w-[1100px]">{image}</div>
            <div className="mx-auto mt-16 grid max-w-[1100px] gap-12 md:grid-cols-2 md:gap-20">{facts}<div className="md:pt-2">{text}</div></div>
          </section>
        ) : (
          <section className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
            <div>{image}</div>
            <div className="space-y-8 lg:sticky lg:top-28">{facts}{text}</div>
          </section>
        );
      })()}
      {previous || next ? (
        <nav aria-label="Browse paintings" className="mx-auto max-w-[1200px] px-5 pb-12 md:px-8 md:pb-16">
          <div className="grid grid-cols-2 gap-4 border-y border-border py-5 sm:gap-8">
            {previous ? (
              <Link to="/work/$slug" params={{ slug: previous.slug }} className="group min-h-11">
                <span className="block text-xs text-muted-foreground">← Previous painting</span>
                <span className="mt-1 block font-display text-lg italic group-hover:text-accent">{previous.title}</span>
              </Link>
            ) : <span aria-hidden="true" />}
            {next ? (
              <Link to="/work/$slug" params={{ slug: next.slug }} className="group min-h-11 text-right">
                <span className="block text-xs text-muted-foreground">Next painting →</span>
                <span className="mt-1 block font-display text-lg italic group-hover:text-accent">{next.title}</span>
              </Link>
            ) : null}
          </div>
        </nav>
      ) : null}
      <TwoNotebooks entry={getNotebook(a.slug)} />
      <section className="mx-auto max-w-[1200px] px-5 pb-16 md:px-8">
        <h2 className="text-2xl md:text-3xl">{a.process?.length ? `Behind the scenes: ${a.title}` : "In the studio"}</h2>
        {a.process?.length ? null : <p className="mt-2 text-muted-foreground">How the paintings get made.</p>}
        <ul className="scroll-fade-x mt-6 flex gap-6 overflow-x-auto pb-2">
          {(a.process?.length ? a.process : studio).map((ph) => (
            <li key={ph.image} className="shrink-0">
              <button type="button" onClick={() => setProc(ph)} className="block cursor-zoom-in text-left" aria-label={`Enlarge: ${ph.caption}`}>
                <MatImage src={img(ph.image)} alt={ph.caption} className="w-fit" imgClassName="h-[180px] w-auto max-w-none md:h-[240px]" />
                {a.process?.length ? <p className="mt-2 text-sm text-muted-foreground">{ph.caption}</p> : null}
              </button>
            </li>
          ))}
        </ul>
      </section>
      {more.length ? (
        <section className="mx-auto max-w-[1200px] px-5 pb-[72px] md:px-8 md:pb-[120px]">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-3xl md:text-4xl">Related paintings</h2>
            <button type="button" onClick={() => setSeed((n) => n + 1)} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-accent">Shuffle</button>
          </div>
          <GalleryRows works={more} group={false} uprightHeight={getOrientation(more[0]!) === "landscape" ? 220 : 300} className="mt-10" />
        </section>
      ) : null}
      <Dialog open={!!proc} onOpenChange={(o) => !o && setProc(null)}>
        <DialogContent className="max-h-[95vh] max-w-[95vw] overflow-auto border-none bg-background p-2 sm:max-w-[95vw]">
          <DialogTitle className="sr-only">{proc?.caption ?? a.title}</DialogTitle>
          <DialogDescription className="sr-only">{proc?.caption ?? ""}</DialogDescription>
          {proc ? <img src={img(proc.image)} {...imageSize(img(proc.image))} alt={proc.caption} className="mx-auto h-auto max-h-[88vh] w-auto max-w-full bg-muted" /> : null}
        </DialogContent>
      </Dialog>
      {(
        <section className="scroll-mt-28 bg-blush/70 pt-16 pb-28 md:pb-16" id="enquire">
          <div className="mx-auto max-w-2xl px-5">
            <h2 className="text-3xl">Enquire about this painting</h2>
            <HowBuyingWorks className="mt-6" />
            <div className="mt-8">
              <EnquiryForm type="artwork" artwork={a.title} submitLabel="Send enquiry" defaultMessage={`I'm interested in "${a.title}" (${a.year}).`} />
            </div>
          </div>
        </section>
      )}
      <Dialog open={wall} onOpenChange={setWall}>
        <DialogContent className="max-w-3xl border-none bg-background p-4">
          <DialogTitle className="font-display text-2xl font-normal">{a.title} on a wall</DialogTitle>
          <DialogDescription>Shown at real size next to a 75 cm-wide sofa.</DialogDescription>
          <WallPreview a={a} />
        </DialogContent>
      </Dialog>
      <Dialog open={zoom} onOpenChange={(o) => { setZoom(o); setScaled(false); }}>
        <DialogContent className="max-h-[95vh] max-w-[95vw] overflow-auto border-none bg-background p-2 sm:max-w-[95vw]">
          <DialogTitle className="sr-only">{a.title}</DialogTitle>
          <DialogDescription className="sr-only">{a.description}</DialogDescription>
          <Button variant="ghost" type="button" onClick={() => setScaled((s) => !s)} className={`mx-auto block h-auto rounded-none p-0 hover:bg-transparent ${scaled ? "w-max max-w-none cursor-zoom-out" : "w-fit max-w-full cursor-zoom-in"}`} aria-label={scaled ? "Zoom out" : "Zoom in"}>
            <img src={img(a.image)} {...imageSize(img(a.image))} alt={artAlt(a)} className={scaled ? "h-auto w-auto max-w-none bg-muted" : "mx-auto h-auto max-h-[88vh] w-auto max-w-full bg-muted object-contain"} />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
