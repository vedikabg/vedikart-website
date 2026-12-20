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
  ["Tell me your idea", "The room, the feeling and any references."],
  ["Agree the direction", "Sketches, colour notes and a fixed quote before I start."],
  ["Making it", "I send progress photos as I paint."],
  ["Delivery", "Packed carefully, insured and shipped, with a certificate of authenticity."],
] as const;

const faq = [
  ["How much does it cost?", "I send a fixed quote based on your idea before I start. It doesn't change later."],
  ["How long does it take?", `Typically ${site.commissionWindow} from the agreed direction, depending on the size and complexity of the painting.`],
  ["What if it doesn't work in the room?", "You see progress photos while I paint, so we can change it before it ships."],
] as const;

function Commissions() {
  return (
    <>
      <PageIntro kicker="Commissions" title="A work made for one room.">
        <p>Bring me a wall, a memory or a feeling, and I paint a piece for exactly that.</p>
        <a href="#enquire" className="mt-6 inline-flex min-h-11 items-center justify-center border border-foreground/70 px-6 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background">Enquire about a commission</a>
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
        <GalleryRows works={pick(["river-through-pines", "coffee-between-continents", "unbound", "cow-and-calf", "magnolia-nocturne"])} uprightFirst className="mt-7 md:mt-10" />
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-3xl">Questions</h2>
        <Accordion type="single" collapsible className="mt-6">
          {faq.map(([q, a]) => (
            <AccordionItem key={q} value={q}><AccordionTrigger className="text-left text-base">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>
      <section className="scroll-mt-28 bg-blush/70 py-16 md:py-20" id="enquire">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl">Start a commission</h2>
          <p className="mt-3 text-muted-foreground">I reply within {site.replyWindow}.</p>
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
                      {["Original painting", "Watercolour on paper", "Oil or acrylic on canvas", "Coloured pencil study", "Not sure, advise me"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="c-where" label="Where will it hang?"><Input id="c-where" name="d_where" maxLength={200} className="bg-card" /></Field>
                    <Field id="c-size" label="Size"><Input id="c-size" name="d_size" maxLength={100} placeholder="e.g. 50 × 70 cm" className="bg-card" /></Field>
                    <Field id="c-colours" label="Colours"><Input id="c-colours" name="d_colours" maxLength={200} className="bg-card" /></Field>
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
