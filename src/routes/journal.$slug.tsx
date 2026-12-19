import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MatImage, coverAlt } from "@/components/site/Art";
import { formatDate, getPost } from "@/data/journal";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const p = getPost(params.slug);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getPost(loaderData.slug) : undefined;
    if (!p) return seo({ title: "Post not found", description: "This post could not be found.", path: "/journal", noindex: true });
    return seo({ title: p.title, description: p.excerpt, path: `/journal/${p.slug}`, type: "article" });
  },
  component: Post,
  notFoundComponent: () => <div className="px-5 py-32 text-center"><h1 className="text-4xl">Post not found</h1><Link to="/journal" className="link-arrow mt-6 inline-flex min-h-11 items-center">All posts →</Link></div>,
  errorComponent: () => <div className="px-5 py-32 text-center">This post could not be loaded.</div>,
});

function Post() {
  const { slug } = Route.useLoaderData();
  const p = getPost(slug);
  if (!p) throw notFound();
  const blocks = p.body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <article className="mx-auto max-w-[680px] px-5 pb-8 pt-10 md:pt-16">
      <Link to="/journal" className="-ml-1 inline-flex min-h-11 items-center px-1 text-sm text-muted-foreground hover:text-foreground">← All posts</Link>
      <p className="kicker mt-8">{formatDate(p.date)}</p>
      <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{p.title}</h1>
      {p.cover ? <MatImage src={img(p.cover)} alt={coverAlt(p.cover, p.title)} priority className="mx-auto mt-10 w-fit max-w-full" imgClassName="h-auto max-h-[70vh] w-auto max-w-full" /> : null}
      <div className="mt-10 space-y-6 text-[18px] leading-relaxed [overflow-wrap:anywhere]">
        {blocks.map((b) => b.startsWith("## ") ? <h2 key={b} className="pt-4 text-2xl">{b.slice(3)}</h2> : <p key={b}>{b}</p>)}
      </div>
      <div className="mt-16 border-t border-border pt-8 text-center">
        <p className="font-display text-2xl">Like what you see?</p>
        <Link to="/work" className="link-arrow mt-2 inline-flex min-h-11 items-center">See the paintings →</Link>
      </div>
    </article>
  );
}
