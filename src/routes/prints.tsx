import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Art";
import { PrintsView } from "@/components/site/PrintsView";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/prints")({
  head: () => seo({ title: "Fine-Art Prints | Vedika", fullTitle: true, description: "Fine-art prints of Vedika's paintings, made to order and shipped flat and insured.", path: "/prints" }),
  component: () => (<><PageIntro kicker="Fine-art prints" title="Prints" /><PrintsView /></>),
});

