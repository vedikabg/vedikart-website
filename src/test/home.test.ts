import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { homeSelection, homeSlugs } from "@/components/site/HomeSelection";
import { availableNow, featuredSlug, getArtwork } from "@/data/artworks";

describe("home page selection", () => {
  it("shows about eight visible paintings and never the hero", () => {
    const list = homeSelection(featuredSlug);
    expect(list.length).toBeGreaterThanOrEqual(6);
    expect(list.length).toBeLessThanOrEqual(8);
    expect(list.some((a) => a.slug === featuredSlug)).toBe(false);
    for (const s of homeSlugs) expect(getArtwork(s), s).toBeDefined();
  });
  it("starts with the available-now paintings other than the hero", () => {
    const now = availableNow.filter((s) => s !== featuredSlug);
    expect(homeSelection(featuredSlug).slice(0, now.length).map((a) => a.slug).sort()).toEqual([...now].sort());
  });
});

describe("home page calls to action", () => {
  const src = ["src/routes/index.tsx", "src/components/site/HomeSelection.tsx"].map((f) => readFileSync(resolve(process.cwd(), f), "utf8")).join("\n");
  const labels = [...src.matchAll(/<Link[^>]*>\s*([^<{]+?)\s*<\/Link>/g)].map((m) => m[1]!.replace(/\s*→$/, "").toLowerCase());
  it("never repeats the same wording", () => {
    expect(labels.length).toBeGreaterThan(3);
    expect(new Set(labels).size).toBe(labels.length);
  });
  it("opens with the painting, no slogan or intro paragraph", () => {
    expect(labels).toContain("see all paintings");
    expect(src).not.toContain("I study the universe");
    expect(src).not.toContain("View the work");
  });
});
