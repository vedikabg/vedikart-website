# VEDIKART STUDIO website

Vedika's art website: original paintings, prints and commissions by enquiry.
Live at https://vedikartstudio.com (GitHub Pages).

- Every page is prebuilt to plain HTML (TanStack Start prerender), so no server is needed.
- Enquiry forms are emailed through Web3Forms to the studio address (`site.formAccessKey` in `src/data/site.ts`).
- Painting photos live in `src/assets/art/*.jpg`. To add a painting, add its photo there and an entry in `src/data/artworks.ts` and `src/data/image-dimensions.ts`.
- Pushing to `main` builds and publishes the site automatically (`.github/workflows/deploy.yml`).

Local: `npm install --legacy-peer-deps`, `npm run dev`, `npm test`, `npm run build`.
