import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GalleryRows, PageIntro } from "@/components/site/Art";
import { ReadMore } from "@/components/site/ReadMore";
import { getCollection, worksIn } from "@/data/collections";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const c = getCollection(params.slug);
    if (!c) throw notFound();
    return { slug: c.slug };
  },
  head: ({ loaderData }) => {
    const c = loaderData ? getCollection(loaderData.slug) : undefined;
    if (!c) return seo({ title: "Collection not found", description: "This collection could not be found.", path: "/collections", noindex: true });
    return seo({ title: c.title, description: c.summary, path: `/collections/${c.slug}`, image: img(c.cover) });
  },
  component: Detail,
  notFoundComponent: () => <div className="px-5 py-32 text-center"><h1 className="text-4xl">Collection not found</h1><Link to="/collections" className="link-arrow mt-6 inline-flex min-h-11 items-center">All collections →</Link></div>,
  errorComponent: () => <div className="px-5 py-32 text-center">This collection could not be loaded.</div>,
});

function Detail() {
  const { slug } = Route.useLoaderData();
  const c = getCollection(slug);
  if (!c) throw notFound();
  const works = worksIn(slug);
  return (
    <>
      <PageIntro kicker={`${c.number ? `${c.number} · ` : ""}${works.length} works`} title={c.title}>
        <ReadMore short={<p>{c.summary}</p>}><p className="font-display text-xl text-foreground">{c.statement}</p></ReadMore>
      </PageIntro>
      <div className="mx-auto max-w-[1200px] px-5 pb-8 md:px-8">
        <GalleryRows works={works} priorityCount={3} titleAs="h2" />
      </div>
    </>
  );
}
