import { getArtwork } from "./artworks";

export interface PrintOption { label: string; price: number }
export interface Print { slug: string; artwork: string; note: string; options: PrintOption[]; hidden?: boolean }

const framedA3 = { label: "Framed A3 (40 × 50 cm, box frame, museum glass)", price: 260 };
const framedA4 = { label: "Framed A4", price: 190 };

export const prints: Print[] = [
  { slug: "vesper", artwork: "magnolia-nocturne",
    note: "Luminous magnolia blossoms and deep foliage against a richly layered blue ground.",
    options: [] },
  { slug: "the-light-i-almost-missed", artwork: "the-light-i-almost-missed",
    note: "A lone figure stands at the edge of a glowing opening in swirling reds, teals and whites.",
    options: [] },
  { slug: "sunset-tide", artwork: "sunset-tide",
    note: "The last light of the day spreads across moving water and softly breaking waves.",
    options: [] },
  { slug: "cascade", artwork: "cascade",
    note: "Water cascades over stepped rocks in a green, sunlit landscape.",
    options: [] },
  // Previously offered print records are retained for future curation.
  { slug: "lakeside-banyan", artwork: "lakeside-banyan", hidden: true,
    note: "Reproduced from the original watercolour in archival inks, keeping the granulation of the washes and the fine ink work in the branches.",
    options: [{ label: "Unframed A4", price: 60 }, { label: "Unframed A3", price: 110 }, framedA3] },
  { slug: "lime-slices", artwork: "lime-slices", hidden: true,
    note: "Coloured pencil loses itself in reproduction unless the paper is right. Printed on a fine-grain rag so the burnished surfaces keep their sheen.",
    options: [{ label: "A5", price: 45 }, { label: "A4", price: 70 }, framedA4] },
  { slug: "leaf-canopy", artwork: "leaf-canopy", hidden: true,
    note: "A quiet, repeatable image — the transparent greens hold well at small scale, which makes this the easiest of the set to live with.",
    options: [{ label: "A5", price: 45 }, { label: "A4", price: 70 }, framedA4] },
  { slug: "mangrove-at-dusk", artwork: "mangrove-at-dusk", hidden: true,
    note: "The pink-to-green shift in the sky is the hardest part of this image to reproduce; proofed three times so the transition stays unbroken.",
    options: [{ label: "A4", price: 60 }, { label: "A3", price: 110 }, framedA3] },
  { slug: "water-conservation", artwork: "water-conservation", hidden: true,
    note: "A large image that wants to be seen large. Printed on a heavy matte rag so the black ground stays deep and the lettering keeps its edge.",
    options: [{ label: "A3", price: 110 }, { label: "A2", price: 180 }, framedA3] },
];

export const visiblePrints = prints.filter((p) => !p.hidden && getArtwork(p.artwork));

export const printSpec = "Giclée · archival pigment inks · Hahnemühle Photo Rag 308gsm · limited edition of 50 · signed & numbered on request · made to order";
