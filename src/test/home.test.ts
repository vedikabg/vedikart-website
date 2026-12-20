import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { homeSelection, homeSlugs } from "@/components/site/HomeSelection";
import { availableNow, featuredSlug, getArtwork } from "@/data/artworks";
import { nav } from "@/data/site";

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
    expect(labels).toContain("prints");
    expect(labels).toContain("commissions");
    expect(src).not.toContain("I study the universe");
    expect(src).not.toContain("View the work");
  });
});

describe("portfolio-first presentation", () => {
  it("uses a single curated selection instead of a sales-first home page", () => {
    const home = readFileSync(resolve(process.cwd(), "src/routes/index.tsx"), "utf8");
    expect(home).toContain("<HomeSelection heroSlug={hero.slug} />");
    expect(home).not.toContain("HowBuyingWorks");
    expect(home).not.toContain("Enquire to buy");
  });
  it("has a compact main navigation and keeps gallery controls non-commercial", () => {
    expect(nav.map((n) => n.label)).toEqual(["Home", "Portfolio", "About", "Contact"]);
    const gallery = readFileSync(resolve(process.cwd(), "src/routes/work.index.tsx"), "utf8");
    expect(gallery).not.toContain("ShopToggle");
    expect(gallery).not.toContain("PaintingPicker");
    expect(gallery).toContain('aria-label="Filter by medium"');
  });
  it("does not display commission budget tiers or print ordering language", () => {
    const commission = readFileSync(resolve(process.cwd(), "src/routes/commissions.tsx"), "utf8");
    const prints = readFileSync(resolve(process.cwd(), "src/components/site/PrintsView.tsx"), "utf8");
    expect(commission).not.toContain("€");
    expect(prints).not.toContain("Send order request");
    expect(prints).toContain('submitLabel="Send enquiry"');
  });
});
