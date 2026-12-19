import { site } from "@/data/site";

/** Three short steps for buying an original by enquiry. Uses only facts stated elsewhere on the site. */
export const buyingSteps = [
  "Enquire about a painting.",
  `I reply within ${site.replyWindow} with shipping and payment details.`,
  "It ships insured, with a certificate of authenticity.",
] as const;

export function HowBuyingWorks({ className = "" }: { className?: string }) {
  return (
    <section aria-labelledby="how-buying-works" className={className}>
      <h2 id="how-buying-works" className="kicker">How buying works</h2>
      <ol className="mt-3 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
        {buyingSteps.map((s, i) => (
          <li key={s} className="flex gap-2 border-t border-foreground/20 pt-3">
            <span className="font-medium text-foreground">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
