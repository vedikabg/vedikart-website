// Static build: every page is prerendered to plain HTML, so the site can be hosted
// on GitHub Pages (or any static host) with no server.
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // Queries and fragments share one static file; avoid overwriting the full gallery.
        filter: (page) => !/[?#]/.test(page.path),
        autoSubfolderIndex: true,
        failOnError: true,
      },
      // Pages that are not linked from anywhere still need to be built.
      pages: [{ path: "/" }, { path: "/links" }, { path: "/story" }, { path: "/portfolio" }],
      sitemap: { enabled: false },
    }),
    viteReact(),
  ],
});
