import { createFileRoute } from "@tanstack/react-router";
import { GalleryRows, PageIntro } from "@/components/site/Art";
import { EnquiryForm, Field, selectClass } from "@/components/site/EnquiryForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { pick } from "@/data/artworks";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/commissions")({
  head: () => seo({ title: "Commission a Painting | Vedika, Dresden", fullTitle: true, description: "Commission an original painting made for your room. A fixed quote before work begins and progress photos along the way.", path: "/commissions" }),
  component: Commissions,
});

const steps = [
  ["Tell me your idea", "Share the room, the feeling, any references and a budget range."],
  ["Agree the direction", "Sketches and colour notes, and a fixed price before any work begins."],
  ["Making it", "Progress images along the way, so changes can happen before it ships."],
  ["Delivery", "Packed carefully, insured and shipped — with a certificate of authenticity."],
] as const;

const faq = [
  ["How much does a commission cost?", "Every commission is quoted as a fixed figure before work begins - no surprises later. Tell me your idea and budget and I will send a quote."],
  ["How long does it take?", `Usually ${site.commissionWindow} from the agreed direction.`],
  ["Can you copy a photograph?", "Yes — though ideally the painting moves beyond it, so it becomes more than a reproduction of the photo."],
  ["What if it doesn't work in the room?", "Progress images are shared throughout, which allows changes before the work is shipped."],
  ["Do you ship internationally?", "Yes. Paper works travel flat; canvases are shipped stretched in a battened crate."],
] as const;

function Commissions() {
  return (
    <>
      <PageIntro kicker="Commissions" title="A work made for one room.">
        Someone brings a wall, a memory, a feeling they cannot quite name — and the piece is made from scratch for exactly that.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-foreground/30 pt-5"><p className="kicker">Step {i + 1}</p><h2 className="mt-2 text-2xl">{t}</h2><p className="mt-2 text-sm text-muted-foreground">{d}</p></li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="kicker">From the studio</p>
        <GalleryRows works={pick(["coffee-between-continents", "unbound", "cow-and-calf"])} className="mt-10" />
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-3xl">Questions</h2>
        <Accordion type="single" collapsible className="mt-6">
          {faq.map(([q, a]) => (
            <AccordionItem key={q} value={q}><AccordionTrigger className="text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>
      <section className="bg-blush/70 py-20" id="enquire">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl">Start a commission</h2>
          <p className="mt-3 text-muted-foreground">Replies within {site.replyWindow}.</p>
          <div className="mt-8">
            <EnquiryForm
              type="commission"
              withUpload
              submitLabel="Send commission enquiry"
              messageLabel="Tell me about your idea"
              extra={
                <>
                  <Field id="c-type" label="Type of work">
                    <select id="c-type" name="d_type" className={selectClass} defaultValue="Original painting">
                      {["Original painting", "Watercolour on paper", "Oil or acrylic on canvas", "Coloured pencil study", "Not sure — advise me"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="c-where" label="Where will it hang?"><Input id="c-where" name="d_where" maxLength={200} className="bg-card" /></Field>
                    <Field id="c-size" label="Size"><Input id="c-size" name="d_size" maxLength={100} placeholder="e.g. 50 × 70 cm" className="bg-card" /></Field>
                    <Field id="c-colours" label="Colours"><Input id="c-colours" name="d_colours" maxLength={200} className="bg-card" /></Field>
                    <Field id="c-budget" label="Budget range">
                      <select id="c-budget" name="d_budget" className={selectClass} defaultValue="">
                        <option value="">Choose…</option>
                        {["€250–500", "€500–1,000", "€1,000–2,500", "€2,500+", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field id="c-needed" label="Needed by"><Input id="c-needed" name="d_needed_by" type="date" className="bg-card" /></Field>
                  </div>
                </>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
