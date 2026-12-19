import { act } from "react";
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { artAlt, coverAlt } from "@/components/site/Art";
import { ReadMore } from "@/components/site/ReadMore";
import { WallPreview } from "@/components/site/WallPreview";
import { artworks } from "@/data/artworks";
import { posts } from "@/data/journal";

// Minimal renderer (react-dom only), so the test needs no extra packages.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
function render(ui: ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  act(() => createRoot(container).render(ui));
  return { container };
}

describe("journal cover alt text", () => {
  it("uses the painting's alt text when the cover is a painting", () => {
    const a = artworks[0]!;
    expect(coverAlt(a.image, "Post")).toBe(artAlt(a));
    expect(coverAlt(a.slug, "Post")).toBe(artAlt(a));
  });
  it("never leaves a cover without alt text", () => {
    expect(coverAlt("not-a-painting", "Studio day")).toBe("Image for the post Studio day");
    for (const p of posts) if (p.cover) expect(coverAlt(p.cover, p.title)).not.toBe("");
  });
});

describe("ReadMore", () => {
  it("toggles with aria-expanded and a 44px tap target", () => {
    const { container } = render(<ReadMore short={<p>Short</p>}><p>Long text</p></ReadMore>);
    const btn = container.querySelector("button")!;
    expect(btn.textContent).toBe("Read more");
    expect(btn.className).toContain("min-h-11");
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    act(() => btn.click());
    expect(container.textContent).toContain("Long text");
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(document.getElementById(btn.getAttribute("aria-controls")!)).not.toBeNull();
  });
});

describe("WallPreview", () => {
  it("puts the size caption in HTML, not tiny SVG text", () => {
    const a = artworks.find((w) => w.size && /\d/.test(w.size));
    if (!a) return;
    const { container } = render(<WallPreview a={a} />);
    if (!container.querySelector("svg")) return;
    expect(container.querySelector("svg text")).toBeNull();
    expect(container.querySelector("figcaption")?.textContent).toContain(a.size!);
  });
});
