import { afterEach, describe, expect, it, vi } from "vitest";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiries";

const base: EnquiryInput = {
  type: "print", name: "QA Test", email: "qa@example.com", artwork: "Vesper",
  details: { shipping_country: "Germany", quantity: "2" },
};

afterEach(() => vi.unstubAllGlobals());

describe("print enquiry validation", () => {
  it.each(["", "   "])("rejects an empty shipping country (%j)", (country) => {
    expect(enquirySchema.safeParse({ ...base, details: { shipping_country: country, quantity: "2" } }).success).toBe(false);
  });

  it.each(["", "0", "11", "1.5", "invalid"])("rejects quantities outside 1–10 whole prints (%j)", (quantity) => {
    expect(enquirySchema.safeParse({ ...base, details: { shipping_country: "Germany", quantity } }).success).toBe(false);
  });

  it.each(["1", "10"])("accepts boundary quantity %s", (quantity) => {
    expect(enquirySchema.safeParse({ ...base, details: { shipping_country: "Germany", quantity } }).success).toBe(true);
  });

  it("does not send an invalid print enquiry to the email service", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitEnquiry({ ...base, details: { shipping_country: "", quantity: "0" } })).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the correct print, size preference, country and quantity after validation", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitEnquiry({ ...base, option: "30 cm wide" })).resolves.toEqual({ ok: true });
    const [url, options] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://formsubmit.co/ajax/vedikartstudio@gmail.com");
    expect(JSON.parse(options.body)).toMatchObject({
      "Enquiry type": "print", "Painting / print": "Vesper", Option: "30 cm wide",
      "shipping country": "Germany", quantity: "2",
    });
  });
});
