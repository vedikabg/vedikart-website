import { createFileRoute, Link } from "@tanstack/react-router";
import { MatImage } from "@/components/site/Art";
import { site } from "@/data/site";
import { img, imageSize } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo({ title: "About Vedika, Artist in Dresden", fullTitle: true, description: "I'm an artist living in Dresden, and I study physics. I paint light on water, magnolias and landscapes.", path: "/about" }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 md:grid-cols-2 md:px-8 md:pt-24">
        <MatImage src={img("vedika-about-first-color")} alt="Portrait of Vedika" priority className="mx-auto max-w-md" />
        <div>
          <p className="kicker">{site.tagline}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl">Hi, I'm Vedika.</h1>
          <p className="mt-6 text-lg leading-relaxed">I'm an artist living in Dresden, and I study physics.</p>
          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            <p>I'm drawn to light on water, magnolias, tide pools, still life and landscape: subjects that reward patience and close looking. My work comes from the same instinct that takes me to physics: a need to look closely at things that feel larger than a single moment.</p>
            <p className="font-display text-xl text-foreground">“Painting is where my curiosity takes a physical form.”</p>
          </div>
        </div>
      </section>

      <section className="mt-24 bg-blush/70 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.3fr_1fr] md:px-8">
          <div>
            <h2 className="text-3xl md:text-4xl">Explore my work.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Browse my paintings, enquire about prints, or commission a piece.</p>
            <div className="mt-6 flex flex-wrap gap-x-6">
              <Link to="/work" className="link-arrow inline-flex min-h-11 items-center">See the paintings →</Link>
              <Link to="/prints" className="link-arrow inline-flex min-h-11 items-center">Enquire about prints →</Link>
              <Link to="/commissions" className="link-arrow inline-flex min-h-11 items-center">Commission a painting →</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            {/* Wall background — warm off-white like a hallway wall */}
            <div className="relative overflow-hidden rounded-sm bg-[#e8e0d5] px-8 pb-12 pt-10 shadow-inner sm:px-10 sm:pb-14 sm:pt-12">
              {/* Subtle wall texture gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#d4c9bb]/40 via-transparent to-[#d4c9bb]/20" />
              {/* Shadow cast by painting onto wall */}
              <div className="absolute left-1/2 top-[3.2rem] h-[calc(100%-6.5rem)] w-[calc(100%-4.5rem)] -translate-x-1/2 rounded-sm bg-black/20 blur-xl" />
              {/* Painting with frame */}
              <div className="relative rounded-[2px] border-[10px] border-[#c8b89a] shadow-[0_8px_32px_rgba(0,0,0,0.38),0_2px_8px_rgba(0,0,0,0.22)]">
                <div className="border-[3px] border-[#b5a080]">
                  <img
                    src={img("magnolia-study-color")}
                    {...imageSize(img("magnolia-study-color"))}
                    alt="Vesper, oil on canvas, shown on a wall"
                    className="block w-full"
                  />
                </div>
              </div>
              {/* Floor / skirting board suggestion */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5 bg-[#c9bfb2]" />
              <div className="pointer-events-none absolute bottom-5 left-0 right-0 h-[2px] bg-[#b8ae9f]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
