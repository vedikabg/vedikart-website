import { describe, expect, it } from "vitest";
import { chunkSizes, getOrientation, groupRows, orientationOf, portfolioNeighbours, portfolioWorks } from "@/lib/gallery";
import { artworks, visibleArtworks } from "@/data/artworks";

describe("gallery orientation", () => {
  it("classifies by width/height thresholds", () => {
    expect(orientationOf(1.2)).toBe("landscape");
    expect(orientationOf(0.8)).toBe("portrait");
    expect(orientationOf(1)).toBe("square");
  });
  it("never mixes landscapes with portraits in a row", () => {
    for (const g of groupRows(artworks)) for (const row of g.rows) {
      const kinds = new Set(row.map((a) => (getOrientation(a) === "landscape" ? "l" : "u")));
      expect(kinds.size).toBe(1);
    }
  });
  it("avoids single orphans", () => {
    expect(chunkSizes(4, 3)).toEqual([2, 2]);
    expect(chunkSizes(7, 3)).toEqual([3, 2, 2]);
    expect(chunkSizes(3, 2)).toEqual([2, 1]);
  });
});

describe("portfolio detail navigation", () => {
  it("introduces more than the homepage feature in the first gallery row", () => {
    const ordered = groupRows(portfolioWorks()).flatMap((g) => g.rows.flat());
    expect(ordered.slice(0, 2).map((a) => a.slug)).toEqual(["leaf-canopy", "mangrove-at-dusk"]);
    expect(ordered.some((a) => a.slug === "magnolia-nocturne")).toBe(true);
    expect(ordered).toHaveLength(visibleArtworks().length);
  });
  it("uses the same order as the gallery and never links to hidden works", () => {
    const ordered = groupRows(portfolioWorks()).flatMap((g) => g.rows.flat());
    for (let i = 0; i < ordered.length; i++) {
      const current = ordered[i]!;
      const { previous, next } = portfolioNeighbours(current.slug, artworks);
      expect(previous?.slug).toBe(ordered[i - 1]?.slug);
      expect(next?.slug).toBe(ordered[i + 1]?.slug);
    }
    expect(portfolioNeighbours("forest-stream", artworks)).toEqual({ previous: undefined, next: undefined });
  });
});
