import { describe, expect, it } from "vitest";
import { chunkSizes, getOrientation, groupRows, orientationOf } from "@/lib/gallery";
import { artworks } from "@/data/artworks";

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
