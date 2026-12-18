import { describe, expect, it } from "vitest";
import { artworks } from "@/data/artworks";
import { matchesBudget, pickPaintings } from "@/lib/picker";

describe("painting picker budget", () => {
  it("under €200 uses real prices", () => {
    expect(matchesBudget({ price: 190 }, "under200")).toBe(true);
    expect(matchesBudget({ price: 200 }, "under200")).toBe(false);
  });
  it("€200–€400 excludes 400", () => {
    expect(matchesBudget({ price: 200 }, "200to400")).toBe(true);
    expect(matchesBudget({ price: 400 }, "200to400")).toBe(false);
  });
  it("price on request only appears under €400+", () => {
    expect(matchesBudget({ price: null }, "400plus")).toBe(true);
    expect(matchesBudget({ price: null }, "under200")).toBe(false);
    expect(matchesBudget({ price: null }, "200to400")).toBe(false);
  });
  it("never suggests sold or archive works", () => {
    expect(pickPaintings(artworks, {}, 99).every((a) => a.status === "available")).toBe(true);
  });
});
