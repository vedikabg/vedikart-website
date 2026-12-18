import { site } from "@/data/site";
import { enquirySchema, type EnquiryInput } from "./enquiry-schema";

const ENDPOINT = "https://api.web3forms.com/submit";

/** Subject line for the studio inbox, e.g. "New enquiry: Vesper - Anna". */
export function enquirySubject(data: EnquiryInput) {
  const title =
    data.type === "commission" ? "Commission" : data.type === "contact" ? "Contact message" : data.artwork || (data.type === "print" ? "Print" : "Artwork");
  const topic = data.type === "print" && data.option ? `${title} + ${data.option}` : title;
  return `New enquiry: ${topic} - ${data.name}`.replace(/[\r\n]+/g, " ");
}

/**
 * Sends an enquiry by email through Web3Forms (a free form-to-email service).
 * The studio inbox receives it with Reply-To set to the visitor.
 */
export async function submitEnquiry(input: EnquiryInput): Promise<{ ok: true }> {
  const data = enquirySchema.parse(input);
  // Bots fill the hidden field; pretend success and send nothing.
  if (data.website) return { ok: true };
  if (!site.formAccessKey) throw new Error(`The form is not connected yet. Please email ${site.email} instead.`);

  const body: Record<string, string> = {
    access_key: site.formAccessKey,
    subject: enquirySubject(data),
    from_name: "VEDIKART STUDIO website",
    replyto: data.email,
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
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(`Your message could not be sent. Please check your connection, or email ${site.email}.`);
  }
  const json = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!res.ok || !json.success) throw new Error(`Your message could not be sent. Please try again, or email ${site.email}.`);
  return { ok: true };
}
