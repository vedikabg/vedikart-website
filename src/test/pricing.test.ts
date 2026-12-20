import { describe, expect, it } from "vitest";
import { priceLabel, optionPriceLabel, sizeLabel, artworkDescriptionLine } from "@/lib/pricing";
import { artworks, availableNow, visibleArtworks } from "@/data/artworks";
import { site } from "@/data/site";
import { collections, countIn } from "@/data/collections";

describe("prices", () => {
  it("shows EUR price when prices are on", () => {
    expect(priceLabel({ price: 1400, status: "available" }, true)).toBe("€1,400");
  });
  it("suppresses painting and print prices when public prices are disabled", () => {
    expect(site.showPrices).toBe(false);
    expect(priceLabel({ price: 320, status: "available" }, site.showPrices)).toBe("");
    expect(priceLabel({ price: null, status: "sold" }, site.showPrices)).toBe("");
    expect(optionPriceLabel(60, site.showPrices)).toBe("");
  });
  it("shows Sold for sold work", () => {
    expect(priceLabel({ price: null, status: "sold" }, true)).toBe("Sold");
  });
  it("omits unknown sizes without inventing dimensions", () => {
    expect(sizeLabel(null)).toBe("");
    expect(artworkDescriptionLine({ medium: "Oil on canvas", size: null })).toBe("Oil on canvas.");
  });
  it("preserves recorded sizes and their multiplication sign", () => {
    expect(artworkDescriptionLine({ medium: "Oil on canvas", size: "100 × 70 cm" })).toBe("Oil on canvas, 100 × 70 cm.");
  });
  it("uses the owner-confirmed dimensions for the three featured paintings", () => {
    expect(visibleArtworks().find((a) => a.title === "Vesper")?.size).toBe("50 × 70 cm");
    expect(visibleArtworks().find((a) => a.title === "The Light I Almost Missed")?.size).toBe("30 × 40 cm");
    expect(visibleArtworks().find((a) => a.title === "Sunset Tide")?.size).toBe("30 × 40 cm");
    expect(visibleArtworks().every((a) => a.size)).toBe(true);
  });
  it("limits direct purchase enquiries to the four specified paintings", () => {
    expect(availableNow).toEqual(["sunset-tide", "magnolia-nocturne", "the-light-i-almost-missed", "cascade"]);
  });
});

describe("data", () => {
  it("never repeats 'on paper on paper' and oils are categorised Oil", () => {
    for (const a of artworks) {
      expect(a.medium).not.toMatch(/on paper on paper/i);
      if (/^oil/i.test(a.medium)) expect(a.category).toBe("Oil");
      if (/^acrylic/i.test(a.medium)) expect(a.category).toBe("Acrylic");
    }
  });
  it("collection counts come from the data", () => {
    const total = collections.reduce((n, c) => n + countIn(c.slug), 0);
    expect(total).toBe(visibleArtworks().length);
  });
});
