import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo({ title: "Privacy (Datenschutzerklärung)", description: "How Vedika's studio website handles personal data under the GDPR (DSGVO).", path: "/privacy" }),
  component: () => (
    <Legal kicker="Datenschutzerklärung" title="Privacy">
      <h2>1. Controller</h2>
      <p>[YOUR FULL NAME], [YOUR ADDRESS], Dresden, Germany — {site.email}</p>
      <h2>2. Enquiry and order forms</h2>
      <p>When you send a message, artwork enquiry, print order request or commission enquiry, your name, email address, message and the details you enter are sent to me by email to answer your request and, where relevant, to prepare a contract (Art. 6(1)(b) GDPR). Data is kept for as long as needed to handle your request and to meet statutory retention duties (e.g. 6–10 years for commercial records), then deleted.</p>
      <h2>3. Hosting and form delivery</h2>
      <p>The website is hosted on GitHub Pages (GitHub, Inc., USA). When you visit, GitHub processes technical data such as your IP address to deliver the pages and keep them secure (Art. 6(1)(f) GDPR). Form messages are delivered to my inbox by FormSubmit and received in Google Gmail; your details are not stored on this website. No cookies and no tracking or analytics tools are used.</p>
      <h2>4. Fonts</h2>
      <p>Fonts are hosted on this website itself. No data is sent to Google or any other font provider.</p>
      <h2>5. Instagram and email links</h2>
      <p>Links to Instagram and email only open when you click them; no data is shared before then.</p>
      <h2>6. Your rights</h2>
      <ul>
        <li>Access, rectification, erasure and restriction of processing (Art. 15–18 GDPR)</li>
        <li>Data portability (Art. 20 GDPR) and objection (Art. 21 GDPR)</li>
        <li>Complaint to a supervisory authority, e.g. Sächsische Datenschutz- und Transparenzbeauftragte</li>
      </ul>
      <p>To exercise these rights, write to {site.email}.</p>
      <p className="text-sm text-muted-foreground">Last updated: [DATE]</p>
    </Legal>
  ),
});
