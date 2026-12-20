import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Art";
import { PrintsView } from "@/components/site/PrintsView";
import { printSpec } from "@/data/prints";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/prints")({
  head: () => seo({ title: "Fine-Art Prints | Vedika", fullTitle: true, description: "Fine-art prints of Vedika's paintings, made to order and shipped flat and insured.", path: "/prints" }),
  component: () => (<><PageIntro title="Fine-art prints">{printSpec}</PageIntro><PrintsView /></>),
});

