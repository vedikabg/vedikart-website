import { describe, expect, it } from "vitest";
import { artworks, getArtwork, pick, selectedSlugs, visibleArtworks, isHiddenArtwork } from "@/data/artworks";
import { collections, countIn, visibleCollections, worksIn } from "@/data/collections";
import { prints, visiblePrints } from "@/data/prints";
import { publicPost, posts } from "@/data/journal";
import { chapters } from "@/data/story";
import { pickPaintings } from "@/lib/picker";
import { pickRelated } from "@/lib/related";

const hiddenSlugs = ["leo", "straw-hat", "water-conservation", "child-in-pink", "forest-stream", "cottage-by-the-bridge", "lakeside-banyan"];

describe("public artwork curation", () => {
  for (const slug of hiddenSlugs) {
    it(`retains ${slug} in data but excludes public reads`, () => {
      expect(artworks.find((a) => a.slug === slug)?.hidden).toBe(true);
      expect(getArtwork(slug)).toBeUndefined();
      expect(isHiddenArtwork(slug)).toBe(true);
      expect(pick([slug])).toEqual([]);
      expect(visibleArtworks().some((a) => a.slug === slug)).toBe(false);
      expect(pickPaintings(artworks, {}, 99).some((a) => a.slug === slug)).toBe(false);
      const current = getArtwork("cascade");
      if (!current) throw new Error("Cascade must remain visible");
      expect(pickRelated(artworks, current, 99).some((a) => a.slug === slug)).toBe(false);
    });
  }
  it("restores a work when hidden is false", () => {
    const leo = artworks.find((a) => a.slug === "leo");
    if (!leo) throw new Error("Leo must remain in the data");
    expect(visibleArtworks([{ ...leo, hidden: false }]).map((a) => a.slug)).toEqual(["leo"]);
  });
  it("counts only the curated paintings", () => {
    expect(visibleArtworks()).toHaveLength(20);
    expect(visibleArtworks().filter((a) => a.collection !== "the-archive")).toHaveLength(20);
  });
  it("hides prints of hidden paintings without deleting them", () => {
    for (const slug of ["water-conservation", "lakeside-banyan"]) {
      expect(prints.some((p) => p.artwork === slug)).toBe(true);
      expect(visiblePrints.some((p) => p.artwork === slug)).toBe(false);
    }
    expect(visiblePrints.map((p) => p.artwork)).toEqual(["magnolia-nocturne", "the-light-i-almost-missed", "sunset-tide", "cascade"]);
    expect(visiblePrints.every((p) => getArtwork(p.artwork)?.printable)).toBe(true);
    expect(visiblePrints.every((p) => p.options.length === 0)).toBe(true);
    for (const slug of ["lime-slices", "leaf-canopy", "mangrove-at-dusk"]) {
      expect(prints.find((p) => p.artwork === slug)?.hidden).toBe(true);
      expect(visiblePrints.some((p) => p.artwork === slug)).toBe(false);
      expect(getArtwork(slug)).toBeDefined();
    }
  });
  it("lists only collections with at least two visible works", () => {
    expect(visibleCollections.map((c) => c.slug)).toEqual(["water-and-light", "table-studies", "atmospheres", "portraits-and-figures"]);
    expect(countIn("portraits-and-figures", artworks)).toBe(2);
    expect(worksIn("portraits-and-figures").map((a) => a.slug)).toEqual(["cow-and-calf", "unbound"]);
    expect(countIn("the-archive")).toBe(0);
    expect(collections.find((c) => c.slug === "the-archive")?.cover).toBe("cottage-bridge");
    expect(worksIn("water-and-light").some((a) => a.slug === "lakeside-banyan")).toBe(false);
    expect(visibleCollections.every((c) => worksIn(c.slug).some((a) => a.image === c.cover || a.slug === c.cover))).toBe(true);
  });
  it("replaces hidden hand-picked works", () => {
    expect(selectedSlugs).toContain("jetty-at-sunset");
    expect(pick(selectedSlugs)).toHaveLength(selectedSlugs.length);
    expect(chapters.find((c) => c.n === "04")?.works).toEqual(["cascade", "garden-path"]);
  });
  it("removes hidden journal cover images while preserving the post", () => {
    const post = posts[0];
    if (!post) throw new Error("Starter post must exist");
    for (const slug of hiddenSlugs) {
      const artwork = artworks.find((a) => a.slug === slug);
      if (!artwork) throw new Error("Hidden work must remain in the data");
      expect(publicPost({ ...post, cover: artwork.image }).cover).toBeUndefined();
      expect(publicPost({ ...post, cover: slug }).body).toBe(post.body);
    }
    expect(publicPost(post).cover).toBe("the-light-i-almost-missed");
  });
});