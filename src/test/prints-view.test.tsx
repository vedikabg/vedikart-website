import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PrintsView } from "@/components/site/PrintsView";
import { submitEnquiry } from "@/lib/enquiries";

vi.mock("@/lib/enquiries", () => ({ submitEnquiry: vi.fn().mockResolvedValue({ ok: true }) }));
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => vi.clearAllMocks());

describe("curated print enquiries", () => {
  it("shows exactly the four selected works and lets a visitor request a preferred format", async () => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    try {
      act(() => root.render(<PrintsView />));
      const articles = [...el.querySelectorAll("article")];
      expect(articles).toHaveLength(4);
      expect(articles.map((a) => a.querySelector("h2")?.textContent)).toEqual([
        "Vesper", "The Light I Almost Missed", "Sunset Tide", "Cascade",
      ]);
      const button = [...articles[0]!.querySelectorAll("button")].find((b) => b.textContent === "Enquire about this print")!;
      act(() => button.click());
      const dialog = document.querySelector('[role="dialog"]')!;
      expect(dialog.textContent).toContain("Enquire about a print — Vesper");
      const form = dialog.querySelector("form")!;
      (form.querySelector('[name="option"]') as HTMLInputElement).value = "30 cm wide, unframed";
      (form.querySelector('[name="name"]') as HTMLInputElement).value = "Anna";
      (form.querySelector('[name="email"]') as HTMLInputElement).value = "anna@example.com";
      const submit = async () => { await act(async () => { form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); }); };
      await submit();
      expect(dialog.querySelector('[role="alert"]')?.textContent).toContain("shipping country");
      expect(submitEnquiry).not.toHaveBeenCalled();
      (form.querySelector('[name="d_shipping_country"]') as HTMLInputElement).value = "Germany";
      (form.querySelector('[name="d_quantity"]') as HTMLInputElement).value = "0";
      await submit();
      expect(dialog.querySelector('[role="alert"]')?.textContent).toContain("quantity between 1 and 10");
      expect(submitEnquiry).not.toHaveBeenCalled();
      (form.querySelector('[name="d_quantity"]') as HTMLInputElement).value = "2";
      await submit();
      expect(submitEnquiry).toHaveBeenCalledWith(expect.objectContaining({
        type: "print", artwork: "Vesper", option: "30 cm wide, unframed",
      }));
    } finally {
      act(() => root.unmount());
      el.remove();
    }
  });
});
