# Notes for coding agents (Codex, Claude, …)

VEDIKART STUDIO, Vedika's art website, is live at https://vedikartstudio.com.

## How it works
- Stack: TanStack Start (React + TypeScript), Tailwind v4 and shadcn/ui.
- Every page is prerendered to static HTML (see `vite.config.ts`), so there is no server.
- Hosting is GitHub Pages. Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`, so **anything merged to `main` goes live within about 2 minutes**. Use a branch and a pull request for anything you are not sure about.
- Enquiry forms post from the browser to FormSubmit (`src/lib/enquiries.ts`) and are emailed to vedikartstudio@gmail.com.
- Where the content lives:
  - page text: `src/routes/*.tsx`
  - shared data: `src/data/{site,artworks,journal,notebooks}.ts`
  - painting photos: `src/assets/art/*.jpg`
- Images: use `img(key)` and spread `imageSize(src)` onto every `<img>`. That gives width, height and a small WebP `srcSet`, which is generated before each build by `scripts/make-variants.mjs`.
- The logo is `src/components/site/Logo.tsx`: the ensō brush circle plus the wordmark, drawn as outlines.

## Rules from the owner
- Light, warm cream look. Never a dark theme.
- Show every painting WHOLE. Never crop it, and never use `object-cover` on an artwork.
- No prices anywhere. Sales are by enquiry only.
  - Sunset Tide, Vesper (slug `magnolia-nocturne`), The Light I Almost Missed and Cascade say "Available now / Enquire to buy".
  - All other paintings say "Enquire about this painting".
- Few menu items and little text. No slogans or intro paragraphs on the home page. Show only the featured painting on the home page; send visitors to the Portfolio for the full gallery. Show only confirmed social profile URLs.
- Copy is in first person ("I"), with British spelling.
- Never invent facts about Vedika: sizes, dates, biography, prices, materials, buyers or terms. Leave a gap, or build a slot that stays hidden while empty, and ask her.

## Before you push
- `npm install --legacy-peer-deps`
- `npx tsc --noEmit -p .`
- `npm test`
- `npm run build`

Keep changes small and focused, and describe them in plain language in the PR, since Vedika reviews the result visually.
