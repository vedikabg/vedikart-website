import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/shipping")({
  head: () => seo({ title: "Shipping, Returns & Terms", description: "Shipping, the 14-day right of withdrawal for prints, and terms for originals and commissions.", path: "/shipping" }),
  component: () => (
    <Legal kicker="Shipping · returns · terms" title="Shipping & Returns">
      <h2>Shipping</h2>
      <p>All work ships from {site.location}. {site.shippingNote} Prints are made to order and ship in {site.printTurnaround}. Works on paper travel flat; canvases are shipped stretched in a battened crate. Originals ship with a certificate of authenticity. Shipping costs are confirmed before payment. [SHIPPING COSTS / CARRIERS]</p>
      <h2>Prices and payment</h2>
      <p>The price of each work is confirmed in my reply to your enquiry, in euros. [STATE WHETHER PRICES INCLUDE VAT, OR THAT NO VAT IS CHARGED UNDER § 19 UStG]. Payment details are sent with the order confirmation. [ACCEPTED PAYMENT METHODS]</p>
      <h2>Right of withdrawal (prints and originals)</h2>
      <p>Consumers have the right to withdraw from the contract within 14 days without giving any reason. The withdrawal period is 14 days from the day you, or a third party named by you, take possession of the goods. To exercise it, inform us ([YOUR FULL NAME], [YOUR ADDRESS], {site.email}) by a clear statement (e.g. an email). We will refund all payments received, including standard delivery costs, within 14 days of receiving your withdrawal. You bear the direct cost of returning the goods. [ADD THE MODEL WITHDRAWAL FORM]</p>
      <h2>Commissions</h2>
      <p>Commissions are made to order to your personal specifications. Under § 312g(2) no. 1 BGB, the right of withdrawal does not apply to goods made to the customer's specifications. The price is agreed as a fixed figure before work begins. [DEPOSIT / PAYMENT TERMS FOR COMMISSIONS]</p>
      <h2>Damage in transit</h2>
      <p>All shipments are insured. If a work arrives damaged, please photograph the packaging and work and contact {site.email} within [X] days.</p>
    </Legal>
  ),
});
