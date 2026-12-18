import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/impressum")({
  head: () => seo({ title: "Impressum", description: "Legal notice (Impressum) for Vedika's art studio according to § 5 DDG.", path: "/impressum" }),
  component: () => (
    <Legal kicker="Legal notice" title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>[YOUR FULL NAME]<br />[STREET AND HOUSE NUMBER]<br />[POSTCODE] Dresden<br />Germany</p>
      <h2>Kontakt</h2>
      <p>E-Mail: {site.email}<br />Telefon: [YOUR PHONE NUMBER]</p>
      <h2>Umsatzsteuer</h2>
      <p>[USt-IdNr. gemäß § 27a UStG: DE…] — or: Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung). [DELETE WHICHEVER DOES NOT APPLY]</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>[YOUR FULL NAME], [ADDRESS AS ABOVE]</p>
      <h2>EU-Streitschlichtung</h2>
      <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    </Legal>
  ),
});
