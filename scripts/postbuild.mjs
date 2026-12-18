// After the static build: write sitemap.xml and 404.html into the client output folder.
import { existsSync, readdirSync, statSync, writeFileSync, copyFileSync } from "node:fs";
import { join, relative } from "node:path";

const out = ["dist/client", ".output/public"].find((d) => existsSync(join(d, "index.html")));
if (!out) throw new Error("postbuild: no built index.html found");
const SITE = "https://vedikartstudio.com";
const skip = new Set(["/not-found", "/story", "/portfolio"]);

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === "index.html") {
      const path = "/" + relative(out, dir).split("\\").join("/");
      const clean = path === "/" ? "/" : path.replace(/\/$/, "");
      if (!skip.has(clean)) pages.push(clean);
    }
  }
})(out);
pages.sort();
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc></url>`).join("\n")}\n</urlset>\n`,
);
const nf = join(out, "not-found", "index.html");
if (existsSync(nf)) copyFileSync(nf, join(out, "404.html"));
console.log(`postbuild: ${pages.length} pages in sitemap, output ${out}`);
