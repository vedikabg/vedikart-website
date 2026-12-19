import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TwoNotebooks } from "@/components/site/TwoNotebooks";

// @testing-library/dom is not installed, so render to static HTML and inspect it.
const html = (entry: Parameters<typeof TwoNotebooks>[0]["entry"]) => renderToStaticMarkup(<TwoNotebooks entry={entry} />);
const doc = (markup: string) => new DOMParser().parseFromString(markup, "text/html");

describe("TwoNotebooks", () => {
  it("renders nothing without an entry", () => {
    expect(html(undefined)).toBe("");
  });

  it("renders nothing for an entry with only blank notes", () => {
    expect(html({ easel: "  ", desk: "", light: "" })).toBe("");
  });

  it("renders both notes and the light line when present", () => {
    const d = doc(html({ easel: "Test easel note.", desk: "Test desk note.", light: "Test light line." }));
    expect(d.querySelector("h2")?.textContent).toBe("Two notebooks");
    expect([...d.querySelectorAll("h3")].map((h) => h.textContent)).toEqual(["At the easel", "At the desk"]);
    expect(d.body.textContent).toContain("Test easel note.");
    expect(d.body.textContent).toContain("Test desk note.");
    expect(d.querySelector("p.italic")?.textContent).toBe("Test light line.");
  });

  it("leaves out a column that has no note", () => {
    const d = doc(html({ easel: "Only the easel." }));
    expect([...d.querySelectorAll("h3")].map((h) => h.textContent)).toEqual(["At the easel"]);
    expect(d.querySelector("p.italic")).toBeNull();
  });
});
