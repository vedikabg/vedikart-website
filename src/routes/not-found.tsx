import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { NotFoundComponent } from "./__root";

// Rendered to 404.html at build time; GitHub Pages shows it for unknown addresses.
export const Route = createFileRoute("/not-found")({
  head: () => seo({ title: "Page not found | Vedika", fullTitle: true, description: "This page could not be found.", path: "/not-found", noindex: true }),
  component: NotFoundComponent,
});
