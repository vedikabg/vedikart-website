import { site } from "@/data/site";
import { enquirySchema, type EnquiryInput } from "./enquiry-schema";

// FormSubmit.co: free, no account. The first enquiry sends a one-time activation email to the inbox.
const endpoint = () => `https://formsubmit.co/ajax/${site.email}`;

/** Subject line for the studio inbox, e.g. "New enquiry: Vesper - Anna". */
export function enquirySubject(data: EnquiryInput) {
  const title =
    data.type === "commission" ? "Commission" : data.type === "contact" ? "Contact message" : data.artwork || (data.type === "print" ? "Print" : "Artwork");
  const topic = data.type === "print" && data.option ? `${title} + ${data.option}` : title;
  return `New enquiry: ${topic} - ${data.name}`.replace(/[\r\n]+/g, " ");
}

/**
 * Sends an enquiry by email through FormSubmit (a free form-to-email service).
 * The studio inbox receives it with Reply-To set to the visitor.
 */
export async function submitEnquiry(input: EnquiryInput): Promise<{ ok: true }> {
  const data = enquirySchema.parse(input);
  // Bots fill the hidden field; pretend success and send nothing.
  if (data.website) return { ok: true };
  const body: Record<string, string> = {
    _subject: enquirySubject(data),
    _template: "table",
    _captcha: "false",
    name: data.name,
    email: data.email,
    "Enquiry type": data.type,
  };
  if (data.artwork) body["Painting / print"] = data.artwork;
  if (data.option) body["Option"] = data.option;
  body["Message"] = data.message || "(No message)";
  for (const [k, v] of Object.entries(data.details ?? {})) body[k.replace(/_/g, " ")] = v;

  let res: Response;
  try {
    res = await fetch(endpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(`Your message could not be sent. Please check your connection, or email ${site.email}.`);
  }
  const json = (await res.json().catch(() => ({}))) as { success?: boolean | string };
  if (!res.ok || String(json.success) !== "true") throw new Error(`Your message could not be sent. Please try again, or email ${site.email}.`);
  return { ok: true };
}
