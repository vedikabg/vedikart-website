import { createFileRoute, Link } from "@tanstack/react-router";
import { artAlt } from "@/components/site/Art";
import { HomeSelection } from "@/components/site/HomeSelection";
import { HowBuyingWorks } from "@/components/site/HowBuyingWorks";
import { availableNow, featuredSlug, getArtwork, pick, visibleArtworks, type Artwork } from "@/data/artworks";
import { formatDate, latestPosts } from "@/data/journal";
import { img, imageSize } from "@/lib/images";
import { artworkDescriptionLine } from "@/lib/pricing";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ title: "Original Paintings from Dresden, Prints & Commissions | Vedika", fullTitle: true, description: "Original paintings, fine-art prints and commissions by Vedika, an artist living in Dresden who studies physics. Watercolour, oil and acrylic, shipped worldwide.", path: "/" }),
  component: Home,
});

const label = "font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground";
const textLink = "inline-flex min-h-11 items-center text-sm font-medium uppercase tracking-[0.16em] text-foreground underline-offset-8 hover:underline";

function Home() {
  const hero = getArtwork(featuredSlug) ?? visibleArtworks()[0];
  if (!hero) return null;
  const available = pick(availableNow).filter((a) => a.slug !== hero.slug);
  return (
    <>
      <h1 className="sr-only">Vedika — original paintings from Dresden</h1>

      {/* Hero: one painting, whole, with breathing room. No slogan. */}
      <section className="mx-auto max-w-[1200px] px-5 pt-6 md:px-8 md:pt-14">
        <Link to="/work/$slug" params={{ slug: hero.slug }} className="group block">
          <img
            src={img(hero.image)}
            {...imageSize(img(hero.image))}
            alt={artAlt(hero)}
            loading="eager"
            fetchPriority="high"
            className="mx-auto block h-auto max-h-[78vh] max-h-[78dvh] w-auto max-w-full bg-muted shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.25)]"
          />
        </Link>
        <div className="mx-auto mt-4 flex max-w-[900px] flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="text-sm text-muted-foreground">
            <span className="font-display italic text-foreground">{hero.title}</span> · {hero.medium}, {hero.year}
          </p>
          <Link to="/work" className={textLink}>See all paintings →</Link>
        </div>
      </section>

      {/* Available now: the works she is ready to sell */}
      {available.length ? (
        <section aria-labelledby="available" className="mx-auto max-w-[1200px] px-5 pt-20 md:px-8 md:pt-32">
          <div className="flex items-baseline justify-between gap-4 border-t border-border pt-6">
            <h2 id="available" className={label}>Available now</h2>
          </div>
          <ul className="mt-8 grid gap-10 sm:grid-cols-2 md:gap-14">
            {available.map((a) => <AvailableCard key={a.slug} a={a} />)}
          </ul>
        </section>
      ) : null}

      {/* A few more, natural proportions; the full set lives on /work */}
      <div className="pt-6 md:pt-10">
        <p className={`mx-auto max-w-[1200px] px-5 md:px-8 ${label} border-t border-border pt-6`}>More paintings</p>
        <HomeSelection heroSlug={hero.slug} exclude={availableNow} />
      </div>

      {/* How buying works */}
      <section className="bg-blush/60 py-14 md:py-20">
        <div className="mx-auto max-w-[1000px] px-5 md:px-8">
          <HowBuyingWorks />
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link to="/commissions" className={textLink}>Commission a painting →</Link>
            <Link to="/prints" className={textLink}>Prints →</Link>
          </div>
        </div>
      </section>

      {/* From the studio: latest journal posts */}
      {latestPosts(2).length ? (
        <section className="mx-auto max-w-[1000px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className={label}>From the studio</h2>
            <Link to="/journal" className={textLink}>Journal →</Link>
          </div>
          <ul className="mt-6 grid gap-8 md:grid-cols-2">
            {latestPosts(2).map((p) => (
              <li key={p.slug}>
                <Link to="/journal/$slug" params={{ slug: p.slug }} className="group block">
                  <p className="text-xs text-muted-foreground">{formatDate(p.date)}</p>
                  <h3 className="mt-1 text-2xl group-hover:text-accent">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

function AvailableCard({ a }: { a: Artwork }) {
  return (
    <li>
      <Link to="/work/$slug" params={{ slug: a.slug }} className="group block">
        <div className="flex aspect-[4/5] items-center justify-center bg-card p-6 md:p-10">
          <img
            src={img(a.image)}
            {...imageSize(img(a.image))}
            alt={artAlt(a)}
            loading="lazy"
            className="block h-auto max-h-full w-auto max-w-full shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-12px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl italic">{a.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{artworkDescriptionLine(a).replace(/\.$/, "")}</p>
          </div>
          <span className="shrink-0 text-sm font-medium underline-offset-4 group-hover:underline">Enquire to buy →</span>
        </div>
      </Link>
    </li>
  );
}
