import { featuredSlug, getArtwork } from "@/data/artworks";
import { site } from "@/data/site";
import { absoluteUrl, img } from "./images";

/** Default share picture: the featured painting (Vesper), shown whole. */
function defaultShareImage() {
  const a = getArtwork(featuredSlug);
  return a ? { src: img(a.image), alt: `${a.title} by Vedika` } : null;
}

export function seo(o: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given, without the " — Vedika" suffix. */
  fullTitle?: boolean;
  image?: string;
  imageAlt?: string;
  type?: string;
  noindex?: boolean;
}) {
  const title = o.fullTitle || o.title === site.title ? o.title : `${o.title} — Vedika`;
  const fallback = defaultShareImage();
  const imageSrc = o.image ?? fallback?.src;
  const imageAlt = o.image ? (o.imageAlt ?? `${o.title} by Vedika`) : (fallback?.alt ?? "Vedika's studio");
  // Placeholder tiles (data: URLs) are never used as share pictures.
  const image = imageSrc && !imageSrc.startsWith("data:") ? absoluteUrl(imageSrc, site.siteUrl) : null;
  const url = absoluteUrl(o.path, site.siteUrl) ?? o.path;
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: o.description },
    { property: "og:title", content: title },
    { property: "og:description", content: o.description },
    { property: "og:type", content: o.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (image)
    meta.push(
      { property: "og:image", content: image },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    );
  if (o.noindex) meta.push({ name: "robots", content: "noindex" });
  return { meta, links: [{ rel: "canonical", href: url }] };
}

/** Search description for a painting page, kept under about 155 characters. */
export function paintingDescription(a: { title: string; medium: string; year: number | string }) {
  const s = `${a.title}, original ${a.medium.toLowerCase()} painting by Vedika, Dresden (${a.year}). Enquire about this painting.`;
  return s.length <= 155 ? s : `${s.slice(0, 152).trimEnd()}…`;
}

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
