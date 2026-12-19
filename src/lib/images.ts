import { imageDimensions } from "@/data/image-dimensions";

// Smaller WebP copies made by scripts/make-variants.mjs (missing during a first local run is fine).
const variantFiles = import.meta.glob("../data/image-variants.json", { eager: true, import: "default" }) as Record<string, Record<string, number[]>>;
const variants: Record<string, number[]> = Object.values(variantFiles)[0] ?? {};
const DEFAULT_SIZES = "(min-width: 1024px) 50vw, 100vw";

// Painting photos live as plain .jpg files next to their old Lovable *.asset.json pointers.
// scripts/fetch-images.mjs downloads any that are missing before a build.
const files = import.meta.glob("../assets/**/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const mods: Record<string, { url: string }> = {};
for (const [path, url] of Object.entries(files)) mods[path.replace(/\.jpg$/, ".jpg.asset.json")] = { url };

const byKey: Record<string, string> = {};
type ImgAttrs = { width: number; height: number; srcSet?: string; sizes?: string };
const dimensionsByUrl: Record<string, ImgAttrs> = {};
for (const [path, mod] of Object.entries(mods)) {
  const key = path.split("/").pop()?.replace(".jpg.asset.json", "");
  if (key) {
    byKey[key] = mod.url;
    const dimensions = imageDimensions[key];
    const widths = variants[key];
    const srcSet = widths?.length
      ? [...widths.map((w) => `/img/${key}-${w}.webp ${w}w`), ...(dimensions ? [`${mod.url} ${dimensions.width}w`] : [])].join(", ")
      : undefined;
    if (dimensions) dimensionsByUrl[mod.url] = srcSet ? { ...dimensions, srcSet, sizes: DEFAULT_SIZES } : dimensions;
  }
}

/** Neutral tile for an artwork whose photo hasn't been uploaded yet (uses its declared dimensions). */
function placeholder(key: string): string {
  const d = imageDimensions[key];
  if (!d) return "";
  const url = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${d.width}" height="${d.height}" viewBox="0 0 ${d.width} ${d.height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6e1f24"/><stop offset="0.55" stop-color="#2f4f52"/><stop offset="1" stop-color="#1f6b6b"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="${d.width / 22}" fill="#f3ece6" fill-opacity="0.85">Photo coming soon</text></svg>`)}`;
  dimensionsByUrl[url] = d;
  return url;
}

export function img(key: string): string {
  return byKey[key] ?? placeholder(key);
}

/** width/height (and, when available, a srcSet of smaller WebP copies) to spread onto an <img>. */
export function imageSize(src: string): ImgAttrs | undefined {
  return dimensionsByUrl[src];
}

/** Makes a URL absolute for share tags. Absolute and data: URLs are returned unchanged. */
export function absoluteUrl(path: string, siteUrl: string): string | null {
  if (/^(https?:|data:)/i.test(path)) return path;
  if (!siteUrl) return null;
  return siteUrl.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}
