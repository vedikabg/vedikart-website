// Downloads painting photos that are still only stored on Lovable (from the *.asset.json pointers)
// and saves them next to the pointer as a plain .jpg. Runs in GitHub Actions; safe to re-run.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "https://vedikartstudio.lovable.app";
let fetched = 0, have = 0, failed = 0;
async function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { await walk(p); continue; }
    if (!name.endsWith(".jpg.asset.json")) continue;
    const target = p.replace(/\.asset\.json$/, "");
    if (existsSync(target)) { have++; continue; }
    const { url } = JSON.parse(readFileSync(p, "utf8"));
    const res = await fetch(ORIGIN + url);
    if (!res.ok) { console.error(`failed ${res.status}: ${url}`); failed++; continue; }
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
    fetched++;
  }
}
await walk("src/assets");
console.log(`images: ${fetched} downloaded, ${have} already present, ${failed} failed`);
if (failed) process.exitCode = 1;
