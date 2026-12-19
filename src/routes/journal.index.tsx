import { createFileRoute, Link } from "@tanstack/react-router";
import { MatImage, PageIntro, coverAlt } from "@/components/site/Art";
import { formatDate, now, sortedPosts } from "@/data/journal";
import { img } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/journal/")({
  head: () => seo({ title: "Journal", description: "New paintings, studio notes and what Vedika is up to right now.", path: "/journal" }),
  component: Journal,
});

function Journal() {
  const list = sortedPosts();
  return (
    <>
      <PageIntro kicker="Journal" title="Notes from the studio" />
      <div className="mx-auto max-w-[720px] px-5">
        {now.length ? (<aside className="mb-14 border border-border bg-card/60 p-6">
          <p className="kicker">Now</p>
          <h2 className="mt-2 text-xl">What I'm up to right now</h2>
          <ul className="mt-4 space-y-1 text-muted-foreground">{now.map((l) => <li key={l}>{l}</li>)}</ul>
        </aside>) : null}
        <ul className="divide-y divide-border">
          {list.map((p) => (
            <li key={p.slug} className="py-10 first:pt-0">
              <Link to="/journal/$slug" params={{ slug: p.slug }} className="group grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0">
                  <p className="kicker">{formatDate(p.date)}</p>
                  <h2 className="mt-2 text-2xl group-hover:text-accent md:text-3xl">{p.title}</h2>
                  <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
                </div>
                {p.cover ? <MatImage src={img(p.cover)} alt={coverAlt(p.cover, p.title)} className="w-fit max-w-full" imgClassName="h-32 w-auto max-w-full" /> : null}
              </Link>
            </li>
          ))}
        </ul>
        {list.length === 0 ? <p className="py-16 text-center text-muted-foreground">No posts yet.</p> : null}
      </div>
    </>
  );
}
