import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Art";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo({ title: "Contact the Studio | Vedika", fullTitle: true, description: "Write to Vedika's studio in Dresden about an original painting, a print or a commission.", path: "/contact" }),
  component: () => (
    <>
      <PageIntro kicker="Contact" title="Write to the studio" />
      <div className="mx-auto grid max-w-5xl gap-14 px-5 md:grid-cols-[1fr_1.6fr] md:px-8">
        <dl className="space-y-5 text-sm">
          <div><dt className="kicker">Email</dt><dd><a className="link-arrow inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="kicker">Instagram</dt><dd><a className="link-arrow inline-flex min-h-11 items-center [overflow-wrap:anywhere]" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">{site.instagram}</a></dd></div>
          <div><dt className="kicker">Reply time</dt><dd className="mt-1">Within {site.replyWindow}</dd></div>
          <div><dt className="kicker">Studio</dt><dd className="mt-1">Based in {site.location}</dd></div>
        </dl>
        <EnquiryForm type="contact" submitLabel="Send message" />
      </div>
    </>
  ),
});
