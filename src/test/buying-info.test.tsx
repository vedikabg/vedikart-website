import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { HowBuyingWorks, buyingSteps } from "@/components/site/HowBuyingWorks";
import { site } from "@/data/site";

vi.mock("@/lib/enquiries", () => ({ submitEnquiry: vi.fn() }));
import { submitEnquiry } from "@/lib/enquiries";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let el: HTMLDivElement;
function mount(node: React.ReactNode) {
  el = document.createElement("div");
  document.body.appendChild(el);
  root = createRoot(el);
  act(() => root!.render(node));
  return el;
}
afterEach(() => {
  act(() => root?.unmount());
  el?.remove();
  vi.clearAllMocks();
});

describe("HowBuyingWorks", () => {
  it("shows three steps with the reply window", () => {
    const c = mount(<HowBuyingWorks />);
    expect(c.querySelectorAll("li")).toHaveLength(3);
    expect(buyingSteps[1]).toContain(site.replyWindow);
    expect(c.textContent).toContain("certificate of authenticity");
  });
});

describe("EnquiryForm submit note", () => {
  it("says no obligation, shows a sending note while sending, and blocks double submits", async () => {
    let resolve!: () => void;
    vi.mocked(submitEnquiry).mockImplementation(() => new Promise((r) => { resolve = () => r({ ok: true }); }));
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
    const c = mount(<EnquiryForm type="contact" submitLabel="Send" />);
    expect(c.textContent).toContain(site.noObligation);

    (c.querySelector('[name="name"]') as HTMLInputElement).value = "Anna";
    (c.querySelector('[name="email"]') as HTMLInputElement).value = "anna@example.com";
    (c.querySelector('[name="message"]') as HTMLTextAreaElement).value = "Hello, I like the painting.";
    const form = c.querySelector("form")!;
    const submit = () => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await act(async () => { submit(); });

    const button = c.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(c.textContent).toContain(site.sendingNote);
    expect(button.disabled).toBe(true);
    await act(async () => { submit(); });
    expect(submitEnquiry).toHaveBeenCalledTimes(1);

    await act(async () => { resolve(); });
    expect(c.querySelector('[role="status"]')?.textContent).toContain("Thank you");
  });
});
