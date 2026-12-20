import { Link } from "@tanstack/react-router";
import { type CSSProperties, type ReactNode } from "react";
import { artworks, visibleArtworks, funFacts, type Artwork } from "@/data/artworks";
import { groupRows, imageRatio } from "@/lib/gallery";
import { img, imageSize } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Soft opacity-only fade; a CSS animation so the image can never stay hidden. */
function FadeImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} className={props.className} />;
}

export function MatImage({ src, alt, priority, className, imgClassName }: { src: string; alt: string; priority?: boolean; className?: string; imgClassName?: string }) {
  return (
    <div className={cn("mat", className)}>
      <FadeImg
        src={src}
        {...imageSize(src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("block h-auto w-full bg-muted", imgClassName)}
      />
    </div>
  );
}

export function artAlt(a: Artwork) {
  return `${a.title}, ${a.medium.toLowerCase()} by Vedika, ${a.year}`;
}

/** Alt text for a journal cover: the painting's own alt when the cover is one of her paintings. */
export function coverAlt(cover: string, postTitle: string) {
  const a = artworks.find((w) => w.image === cover || w.slug === cover);
  return a ? artAlt(a) : `Image for the post ${postTitle}`;
}

function Caption({ a, titleAs: Title = "h3" }: { a: Artwork; titleAs?: "h2" | "h3" }) {
  const fact = funFacts[a.slug];
  return (
    <div className="mt-4 space-y-0.5">
      <Title className="font-display text-xl italic leading-snug">{a.title}</Title>
      {a.process?.length ? <p className="kicker !text-accent">Behind the scenes</p> : null}
      <p className="text-sm text-muted-foreground">{[a.medium.split(" on ")[0], a.size, a.year].filter(Boolean).join(" · ")}</p>
      {fact ? <p className="text-sm text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:hidden">{fact}</p> : null}
    </div>
  );
}

/**
 * Orientation-grouped justified rows: every frame in a row shares one image height.
 * Full rows fill the width (flex-grow = ratio, basis = mat padding); short rows sit centred at the target height.
 */
export function GalleryRows({ works, priorityCount = 0, captions = true, group = true, uprightFirst = false, landscapeHeight = 300, uprightHeight = 340, titleAs = "h3", className }: {
  works: Artwork[]; priorityCount?: number; captions?: boolean; group?: boolean; uprightFirst?: boolean; landscapeHeight?: number; uprightHeight?: number;
  /** Heading level for painting titles: "h2" when the gallery sits straight under the page's h1. */
  titleAs?: "h2" | "h3"; className?: string;
}) {
  const visible = visibleArtworks(works);
  const groups = group ? groupRows(visible) : [{ kind: "upright" as const, rows: visible.length ? [visible] : [], perRow: visible.length }];
  if (uprightFirst) groups.reverse();
  let idx = 0;
  return (
    <div className={cn("space-y-10 sm:space-y-16 md:space-y-24", className)}>
      {groups.map((g) => (
        <div key={g.kind} className="space-y-7 sm:space-y-10 md:space-y-16">
          {g.rows.map((row) => {
            const full = row.length === g.perRow && row.length > 1;
            const h = g.kind === "landscape" ? landscapeHeight : uprightHeight;
            return (
              <div key={row.map((r) => r.slug).join()} className={cn("flex flex-col gap-7 sm:flex-row sm:gap-10", !full && "sm:justify-center")}>
                {row.map((a) => {
                  const r = imageRatio(a.image);
                  const i = idx++;
                  const style = { "--r": r, "--h": `${h}px` } as CSSProperties;
                  return (
                    <Link
                      key={a.slug}
                      to="/work/$slug"
                      params={{ slug: a.slug }}
                      style={style}
                      className={cn(
                        "group block min-w-0",
                        full ? "sm:[flex:var(--r)_1_var(--mat-pad2)]" : "sm:w-[calc(var(--h)*var(--r)+var(--mat-pad2))] sm:max-w-full",
                      )}
                    >
                      <MatImage src={img(a.image)} alt={artAlt(a)} priority={i < priorityCount} className="transition-[translate,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-mat-hover" />
                      {captions ? <Caption a={a} titleAs={titleAs} /> : <p className="mt-3 font-display text-sm italic">{a.title}, {a.year}</p>}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Thumbnails sharing one height, uncropped. */
export function ThumbRow({ works, heightClass = "h-20" }: { works: Artwork[]; heightClass?: string }) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      {visibleArtworks(works).map((a) => (
        <div key={a.slug} className="mat !p-1">
          <FadeImg src={img(a.image)} {...imageSize(img(a.image))} alt="" loading="lazy" className={cn("block w-auto bg-muted", heightClass)} />
        </div>
      ))}
    </div>
  );
}

export function PageIntro({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-12 pt-16 text-center md:pb-16 md:pt-24">
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h1 className={cn("text-4xl leading-tight md:text-6xl", kicker && "mt-4")}>{title}</h1>
      {children ? <div className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div> : null}
    </section>
  );
}
