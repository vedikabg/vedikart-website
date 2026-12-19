import { createFileRoute, Link } from "@tanstack/react-router";
import { artAlt } from "@/components/site/Art";
import { HomeSelection } from "@/components/site/HomeSelection";
import { visibleArtworks, getArtwork, featuredSlug } from "@/data/artworks";
import { formatDate, latestPosts } from "@/data/journal";
import { site } from "@/data/site";
import { img, imageSize } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ title: "Original Paintings from Dresden, Prints & Commissions | Vedika", fullTitle: true, description: "Original paintings, fine-art prints and commissions by Vedika, an artist living in Dresden who studies physics. Watercolour, oil and acrylic, shipped worldwide.", path: "/" }),
  component: Home,
});

function Home() {
  const hero = getArtwork(featuredSlug) ?? visibleArtworks()[0];
  if (!hero) return null;
  return (
    <>
      {/* Intro section — kicker and name on one line */}
      <section className="mx-auto max-w-[720px] px-6 pb-8 pt-10 md:px-8 md:pb-12 md:pt-20">
        <h1 className="mb-6 font-serif text-4xl font-light italic leading-none tracking-tight text-foreground md:text-6xl">
          Vedika
          <span className="ml-4 align-middle font-sans text-sm font-normal uppercase not-italic tracking-[0.22em] text-muted-foreground">
            Dresden
          </span>
          <span className="sr-only"> — original paintings from Dresden</span>
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          I study the universe by day. By night, I paint magnolias, tide pools and water. Both feel like the same obsession.
        </p>
        <div className="mt-6 md:mt-8">
          <Link
            to="/work"
            className="inline-flex min-h-11 items-center bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            See the paintings
          </Link>
        </div>
      </section>

      {/* Featured painting — full width, uncropped, no overlay */}
      <section className="w-full">
        <div className="mx-auto max-w-[1200px] px-0 md:px-8">
          <img
            src={img(hero.image)}
            {...imageSize(img(hero.image))}
            alt={artAlt(hero)}
            loading="eager"
            fetchPriority="high"
            className="block h-auto w-full bg-muted md:mx-auto md:max-h-[85vh] md:w-auto md:max-w-full"
          />
          <p className="px-6 pt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground md:px-0">
            {hero.title} — {hero.medium ?? "Oil on canvas"}
          </p>
        </div>
      </section>

      {/* A curated few — the full set lives on /work */}
      <HomeSelection heroSlug={hero.slug} />

      {/* Studio glimpse — small strip with landscape photo */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-16">
        <div className="flex flex-col gap-8 border-t border-border pt-10 md:flex-row md:items-start md:gap-14 md:pt-14">
          <div className="w-full flex-shrink-0 md:w-72">
            <div className="aspect-video overflow-hidden bg-muted">
              <img
                src={img("vedika-studio-pink-painting")}
                width={1178}
                height={662}
                alt="Vedika painting in her studio"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              The studio
            </p>
            <p className="mt-4 text-xl font-serif font-light italic leading-snug text-foreground md:text-2xl">
              This is where it starts.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A cup of tea, a jar of brushes, something worth looking at.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.18em] text-foreground underline-offset-4 hover:underline"
            >
              Read more →
            </Link>
          </div>
        </div>
      </section>

      {latestPosts(2).length ? (
        <section className="border-t border-border bg-card/50 py-[72px] md:py-[120px]">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="kicker">From the journal</p><h2 className="mt-3 text-3xl">What I'm up to</h2></div><Link to="/journal" className="link-arrow inline-flex min-h-11 items-center">All posts →</Link></div>
            <ul className="mt-10 grid gap-10 md:grid-cols-2">
              {latestPosts(2).map((p) => (
                <li key={p.slug}><Link to="/journal/$slug" params={{ slug: p.slug }} className="group block"><p className="kicker">{formatDate(p.date)}</p><h3 className="mt-2 text-2xl group-hover:text-accent">{p.title}</h3><p className="mt-2 text-muted-foreground">{p.excerpt}</p></Link></li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-5 py-[72px] text-center md:py-[120px]">
        <h2 className="text-3xl md:text-5xl">Take a painting home.</h2>
        <p className="mt-5 text-muted-foreground">{site.shippingNote}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/commissions" className="bg-primary px-10 py-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">Commission a painting</Link>
          <Link to="/prints" className="border border-foreground px-10 py-4 text-sm font-medium hover:bg-foreground hover:text-background">Shop prints</Link>
        </div>
      </section>
    </>
  );
}
