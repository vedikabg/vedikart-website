import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { artAlt } from "@/components/site/Art";
import { studioSocialLinks } from "@/data/site";
import { availableNow, featuredSlug, getArtwork, visibleArtworks } from "@/data/artworks";
import { img, imageSize } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ title: "Vedika — Paintings from Dresden | Vedikart Studio", fullTitle: true, description: "Explore my portfolio of watercolour, oil and acrylic paintings and drawings. Original works, prints and commissions by enquiry.", path: "/" }),
  component: Home,
});

const textLink = "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline-offset-8 hover:underline";

function Home() {
  const hero = getArtwork(featuredSlug) ?? visibleArtworks()[0];
  if (!hero) return null;
  const src = img(hero.image);
  return (
    <>
      <h1 className="sr-only">Vedika — original paintings from Dresden</h1>

      {/* A gallery wall, not a storefront: one painting shown whole. */}
      <section aria-label="Featured painting" className="mx-auto max-w-[920px] px-5 pt-5 md:px-8 md:pt-9">
        <figure className="mx-auto lg:max-w-[min(100%,94svh)]">
          <Link to="/work/$slug" params={{ slug: hero.slug }} className="group block w-full" aria-label={`View ${hero.title}`}>
            <img
              src={src}
              {...imageSize(src)}
              alt={artAlt(hero)}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) min(856px, 94svh), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
              className="block h-auto w-full bg-muted shadow-mat transition-opacity duration-300 group-hover:opacity-95"
            />
          </Link>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 md:mt-5">
            <div>
              <p className="font-display text-2xl italic leading-snug">{hero.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{[hero.medium, hero.size, hero.year].filter(Boolean).join(" · ")}</p>
              {availableNow.includes(hero.slug) ? <p className="mt-1 text-xs text-accent">Available now</p> : null}
            </div>
            <nav aria-label="Explore the studio" className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
              <Link to="/work" className="inline-flex min-h-11 items-center gap-2 bg-accent px-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/85 sm:px-4">View portfolio →</Link>
              <Link to="/prints" className={textLink}>Prints</Link>
              <Link to="/commissions" className={textLink}>Commissions</Link>
            </nav>
          </figcaption>
        </figure>
      </section>

      {/* The social profiles live with the studio photograph instead of interrupting the artwork. */}
      <section aria-labelledby="studio-links" className="mx-auto max-w-[920px] px-5 md:px-8">
        <div className="mx-auto mt-8 grid items-center gap-6 border-t border-border pt-8 md:mt-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:pt-12 lg:max-w-[min(100%,94svh)]">
          <Link to="/about" className="mx-auto block w-full max-w-full" aria-label="About Vedika">
            <img
              src={img("vedika-painting-process")}
              {...imageSize(img("vedika-painting-process"))}
              alt="Vedika painting in her studio beside her palette, brushes and flowers"
              loading="lazy"
              className="block h-auto w-full max-w-full"
            />
          </Link>
          <div className="min-w-0">
            <h2 id="studio-links" className="text-3xl lg:text-4xl">From the studio</h2>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-0">
              <Link to="/about" className={textLink}>About me →</Link>
              <Link to="/journal" className={textLink}>Read my journal →</Link>
            </div>
            <div className="mt-3 border-t border-border pt-4">
              <h3 className="font-sans text-sm font-medium text-muted-foreground">Follow the studio</h3>
              <nav aria-label="Social media" className="mt-1 grid grid-cols-2 gap-x-3">
                {studioSocialLinks.map(({ label, href }) => {
                  const SocialIcon = label === "Instagram" ? Instagram : Youtube;
                  return (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 border-b border-border text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                      <SocialIcon aria-hidden="true" size={17} strokeWidth={1.6} className="shrink-0" />
                      {label}
                      <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.6} className="ml-auto shrink-0 text-muted-foreground group-hover:text-accent" />
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
