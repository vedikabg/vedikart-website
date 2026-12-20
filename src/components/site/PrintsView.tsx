import { ReadMore } from "@/components/site/ReadMore";
import { useState } from "react";
import { MatImage, artAlt } from "@/components/site/Art";
import { EnquiryForm, Field, selectClass } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { getArtwork } from "@/data/artworks";
import { printSpec, visiblePrints, type Print } from "@/data/prints";
import { site } from "@/data/site";
import { img } from "@/lib/images";

const made = [
  ["Archival inks", "Pigment inks rated for a century or more."],
  ["Cotton rag paper", "Hahnemühle Photo Rag, matte 308gsm."],
  ["Limited editions", "Capped at fifty, never reprinted."],
  ["Made to order", "Nothing warehoused; packed flat and shipped, ready to frame."],
] as const;

function PrintItem({ p, flip, onOrder }: { p: Print; flip: boolean; onOrder: (p: Print, opt: string) => void }) {
  const a = getArtwork(p.artwork);
  const [opt, setOpt] = useState(0);
  const o = p.options[opt];
  if (!a) return null;
  return (
    <article id={p.slug} className="grid scroll-mt-24 items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={`flex justify-center ${flip ? "md:order-2" : ""}`}><MatImage src={img(a.image)} alt={`Print of ${artAlt(a)}`} className="w-fit max-w-full" imgClassName="h-auto max-h-[420px] w-auto max-w-full" /></div>
      <div>
        <p className="kicker">Giclée print · edition of 50</p>
        <h2 className="mt-3 text-3xl italic">{a.title}</h2>
        {p.options.length ? <ReadMore className="mt-4 leading-relaxed text-muted-foreground" short={<p>{p.note.split(/(?<=[.—;]) /)[0]}</p>}><p>{p.note}</p></ReadMore> : <p className="mt-4 leading-relaxed text-muted-foreground">{p.note}</p>}
        {p.options.length > 0 ? <fieldset className="mt-6">
          <legend className="text-sm font-medium">Size / option</legend>
          <div className="mt-3 grid gap-2">
            {p.options.map((x, i) => (
              <label key={x.label} className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 border px-4 py-3 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring ${i === opt ? "border-foreground bg-card" : "border-border"}`}>
                <span className="flex items-center gap-3"><input type="radio" name={`opt-${p.slug}`} checked={i === opt} onChange={() => setOpt(i)} className="size-4 accent-accent" />{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset> : <p className="mt-6 text-sm text-muted-foreground">Print sizes and formats by enquiry.</p>}
        <Button size="lg" className="mt-6 w-full rounded-none px-8 sm:w-auto" onClick={() => onOrder(p, o?.label ?? "")}>Enquire about this print</Button>
        <p className="mt-3 text-xs text-muted-foreground">Made to order · ships in {site.printTurnaround} · 14-day right of withdrawal</p>
      </div>
    </article>
  );
}

export function PrintsView() {
  const [order, setOrder] = useState<{ p: Print; opt: string } | null>(null);
  const a = order ? getArtwork(order.p.artwork) : undefined;
  return (
    <>
      <p className="mx-auto mb-12 max-w-2xl px-5 text-center text-muted-foreground">{printSpec}. Ships in {site.printTurnaround}.</p>
      <div className="mx-auto max-w-[1200px] space-y-[72px] px-5 md:space-y-[120px] md:px-8">
        {visiblePrints.map((p, i) => <PrintItem key={p.slug} p={p} flip={i % 2 === 1} onOrder={(pp, opt) => setOrder({ p: pp, opt })} />)}
      </div>
      <section className="mt-[72px] bg-blush/70 py-20 md:mt-[120px]">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="kicker">How they are made</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {made.map(([t, d]) => <li key={t} className="border-t border-foreground/30 pt-5"><h3 className="text-xl">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <Dialog open={!!order} onOpenChange={(o) => !o && setOrder(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto bg-background sm:max-w-xl">
          <DialogTitle className="font-display text-2xl font-normal">Enquire about a print — {a?.title}</DialogTitle>
          <DialogDescription>Send an enquiry and I will confirm the edition number, shipping cost and payment details within {site.replyWindow}.</DialogDescription>
          {order ? (
            <EnquiryForm
              key={order.p.slug + order.opt}
              type="print"
              artwork={a?.title ?? order.p.slug}
              submitLabel="Send enquiry"
              extra={
                <>
                  {order.p.options.length ? (
                    <Field id="print-option" label="Option">
                      <select id="print-option" name="option" defaultValue={order.opt} className={selectClass}>
                        {order.p.options.map((x) => <option key={x.label} value={x.label}>{x.label}</option>)}
                      </select>
                    </Field>
                  ) : (
                    <Field id="print-option" label="Preferred print size or format (optional)">
                      <Input id="print-option" name="option" maxLength={200} className="bg-card" placeholder="Tell me the size or format you have in mind" />
                    </Field>
                  )}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="print-country" label="Shipping country"><Input id="print-country" name="d_shipping_country" required maxLength={80} autoComplete="country-name" className="bg-card" /></Field>
                    <Field id="print-qty" label="Quantity"><Input id="print-qty" name="d_quantity" type="number" min={1} max={10} defaultValue={1} className="bg-card" /></Field>
                  </div>
                </>
              }
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
