import { createFileRoute, Link } from "@tanstack/react-router";
import { MatImage, PageIntro, ThumbRow } from "@/components/site/Art";
import { visibleCollections, countIn, worksIn } from "@/data/collections";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/collections/")({
  head: () => seo({ title: "Collections", description: `${visibleCollections.map((c) => c.title).join(", ")} — Vedika's bodies of work.`, path: "/collections" }),
  component: () => (
    <>
      <PageIntro kicker="Collections" title="Bodies of work" />
      <ul className="mx-auto grid max-w-[1200px] gap-[72px] px-5 pb-8 md:gap-[120px] md:px-8">
        {visibleCollections.map((c, i) => (
          <li key={c.slug}>
            <Link to="/collections/$slug" params={{ slug: c.slug }} className="group grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={`flex justify-center ${i % 2 ? "md:order-2" : ""}`}><MatImage src={img(c.cover)} alt={`Cover of the ${c.title} collection`} priority={i < 2} className="w-fit max-w-full transition-[translate,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-mat-hover" imgClassName="h-auto max-h-[460px] w-auto max-w-full" /></div>
              <div>
                <p className="kicker">{c.number ? `${c.number} · ` : ""}{countIn(c.slug)} works</p>
                <h2 className="mt-3 text-3xl group-hover:text-accent md:text-4xl">{c.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{c.summary}</p>
                <div className="mt-6"><ThumbRow works={worksIn(c.slug).filter((w) => w.image !== c.cover).slice(0, 3)} /></div>
                <span className="link-arrow mt-6 inline-block">View collection →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  ),
});
