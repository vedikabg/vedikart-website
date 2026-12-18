import { describe, expect, it } from "vitest";
import { absoluteUrl } from "@/lib/images";
import { paintingDescription, seo } from "@/lib/seo";
import { enquirySubject } from "@/lib/enquiries";
import { artAlt } from "@/components/site/Art";
import { artworks } from "@/data/artworks";

describe("absoluteUrl", () => {
  it("keeps absolute and data URLs", () => {
    expect(absoluteUrl("https://x.dev/a.jpg", "https://vedikartstudio.com")).toBe("https://x.dev/a.jpg");
    expect(absoluteUrl("data:image/svg+xml,abc", "")).toBe("data:image/svg+xml,abc");
  });
  it("prefixes relative paths", () => {
    expect(absoluteUrl("/work/cascade", "https://vedikartstudio.com/")).toBe("https://vedikartstudio.com/work/cascade");
  });
  it("returns null for a relative path without a site URL", () => {
    expect(absoluteUrl("/a", "")).toBeNull();
  });
});

describe("seo", () => {
  it("uses absolute canonical and full titles", () => {
    const h = seo({ title: "Fine-Art Prints | Vedika", fullTitle: true, description: "d", path: "/prints" });
    expect(h.meta[0]).toEqual({ title: "Fine-Art Prints | Vedika" });
    expect(h.links[0]?.href).toBe("https://vedikartstudio.com/prints");
  });
  it("keeps painting descriptions short", () => {
    for (const a of artworks) expect(paintingDescription(a).length).toBeLessThanOrEqual(155);
  });
  it("uses short alt text", () => {
    const a = artworks[0]!;
    expect(artAlt(a)).toBe(`${a.title}, ${a.medium.toLowerCase()} by Vedika, ${a.year}`);
  });
});

describe("enquirySubject", () => {
  it("names the painting and visitor, with no line breaks", () => {
    expect(enquirySubject({ type: "artwork", artwork: "Vesper", name: "An\nna", email: "a@b.c" })).toBe("New enquiry: Vesper - An na");
    expect(enquirySubject({ type: "print", artwork: "Vesper", option: "A4", name: "B", email: "a@b.c" })).toBe("New enquiry: Vesper + A4 - B");
  });
});
