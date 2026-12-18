import { describe, expect, it } from "vitest";
import { artworks, moods } from "@/data/artworks";
import { getOrientation } from "@/lib/gallery";
import { pickRelated } from "@/lib/related";

describe("pickRelated", () => {
  for (const cur of artworks.filter((a) => a.status !== "archive")) {
    it(`picks valid works for ${cur.slug}`, () => {
      const picks = pickRelated(artworks, cur, 4);
      expect(picks.length).toBe(4);
      expect(picks.some((p) => p.slug === cur.slug)).toBe(false);
      expect(picks.some((p) => p.status === "archive")).toBe(false);
      expect(new Set(picks.map((p) => getOrientation(p) === "landscape")).size).toBe(1);
    });
  }
  it("puts same mood or collection first", () => {
    const cur = artworks.find((a) => a.slug === "cascade")!;
    const first = pickRelated(artworks, cur, 4)[0]!;
    expect(moods[first.slug] === moods[cur.slug] || first.collection === cur.collection).toBe(true);
  });
});
