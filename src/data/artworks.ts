// Set hidden: true to remove a painting from the site without deleting it.
export type Category = "Watercolour" | "Oil" | "Acrylic" | "Coloured Pencil" | "Charcoal" | "Poster Colour";
export type Status = "available" | "sold" | "archive";
export type Theme = "water" | "foliage" | "dusk" | "still-life";

export interface Artwork {
  slug: string;
  title: string;
  year: number;
  medium: string;
  /** null = dimensions not recorded; omit from public display. */
  size: string | null;
  category: Category;
  collection: string;
  /** EUR; null = price on request */
  price: number | null;
  status: Status;
  printable: boolean;
  story: string;
  description: string;
  image: string;
  themes: Theme[];
  note?: string;
  // hidden works stay in the data but are not shown anywhere on the site; set to false to bring one back
  hidden?: boolean;
  /** Real work-in-progress / detail photos only (image keys). Empty or missing = no section. */
  process?: { image: string; caption: string }[];
}

export const artworks: Artwork[] = [
  { slug: "the-light-i-almost-missed", title: "The Light I Almost Missed", year: 2026, medium: "Acrylic on canvas", size: "30 × 40 cm", category: "Acrylic", collection: "atmospheres", price: null, status: "available", printable: true, image: "the-light-i-almost-missed", themes: [],
    story: "A lone figure at the edge of a glowing opening, with fluid reds, teals and whites swirling overhead like a nebula.",
    description: "Poured and layered acrylic in deep red, teal and white forms an arch of light around a small black silhouette, who stands on a dark reflective ground looking into the glow.",
    process: [] },
  { slug: "magnolia-nocturne", title: "Vesper", year: 2026, medium: "Oil on canvas", size: "50 × 70 cm", category: "Oil", collection: "atmospheres", price: null, status: "available", printable: true, image: "magnolia-study-color", themes: ["foliage"],
    story: "A new study of magnolia blossoms, where luminous petals and deep foliage emerge against a richly layered blue ground.",
    description: "A contemporary floral study of magnolia blossoms and buds spreading across a deep blue ground, with softly modelled petals and a sweeping branch structure." },
  { slug: "sunset-tide", title: "Sunset Tide", year: 2026, medium: "Oil on canvas", size: "30 × 40 cm", category: "Oil", collection: "water-and-light", price: null, status: "available", printable: true, image: "sunset-tide", themes: ["water", "dusk"],
    story: "A study of the last light spreading across moving water, from the bright horizon to the breaking waves at shore.",
    description: "A warm sunset seascape with layered clouds, a glowing reflection across the water and softly breaking waves along the shoreline." },
  { slug: "coffee-between-continents", title: "Coffee Between Continents", year: 2025, medium: "Oil on canvas", size: "100 × 70 cm", category: "Oil", collection: "atmospheres", price: 1400, status: "available", printable: false, image: "coffee-between-continents", themes: [],
    story: "One of the most renowned projects of my career — painted for Café Amate in Dresden to tell their coffee story, and the largest canvas I have done so far.",
    description: "A large oil painting: a woman breathes in the steam of her cup in a European old-town square, while a stream of coffee pours down from a floating grove and the map of Mexico hangs in the sky with a hummingbird, dancers and a stepped pyramid inside it." },
  { slug: "lakeside-banyan", hidden: true, title: "Lakeside Banyan", year: 2025, medium: "Watercolour and ink on paper", size: "38 × 28 cm", category: "Watercolour", collection: "water-and-light", price: 320, status: "available", printable: true, image: "lakeside-banyan", themes: ["water", "foliage"],
    story: "An early watercolour from my practice days — made while I was still learning the medium, simply to practise.",
    description: "An old banyan holds the right side of the picture while a village floats on the far shore." },
  { slug: "water-conservation", hidden: true, title: "Water Conservation", year: 2024, medium: "Watercolour and poster colour on paper", size: "56 × 38 cm", category: "Watercolour", collection: "atmospheres", price: 420, status: "available", printable: true, image: "water-conservation", themes: ["water"],
    story: "Made during my university days to represent water conservation — a face, a cupped hand and a running tap, all sharing one body of water.",
    description: "A large paper work on a black ground: a profile grown through with trees, a cupped hand holding a reef, and a running tap above it. Painted in watercolour and poster colour with hand-lettered text." },
  { slug: "cascade", title: "Cascade", year: 2026, medium: "Oil on canvas", size: "30 × 30 cm", category: "Oil", collection: "water-and-light", price: 450, status: "available", printable: true, image: "cascade", themes: ["water"],
    story: "From my oil painting practice series — the falling water was worked and reworked until it broke properly.",
    description: "A stepped waterfall in oil on canvas. The white water was worked last, dry-brushed over the rock so the falling edges keep their broken texture." },
  { slug: "leaf-canopy", title: "Leaf Canopy", year: 2025, medium: "Watercolour on cold-pressed paper", size: "30 × 21 cm", category: "Watercolour", collection: "atmospheres", price: 260, status: "available", printable: false, image: "leaf-canopy", themes: ["foliage"],
    story: "A new watercolour technique I was trying — this entire pattern is built from a single colour, layered leaf over leaf.",
    description: "Overlapping sprigs of foliage painted in transparent layers of one colour against a deep green ground, each leaf a single confident wash." },
  { slug: "lime-slices", title: "Lime Slices", year: 2020, medium: "Coloured pencil on paper", size: "21 × 12 cm", category: "Coloured Pencil", collection: "table-studies", price: 240, status: "available", printable: false, image: "lime-slices", themes: ["still-life"],
    story: "A pencil study made during the corona lockdown to refine my pencil skills — and it came out as one of my favourites.",
    description: "Cut limes filling the whole sheet, rendered in coloured pencil and burnished until the flesh turns translucent and the pith reads as light rather than white." },
  { slug: "mangrove-at-dusk", title: "Mangrove at Dusk", year: 2024, medium: "Watercolour and ink on paper", size: "38 × 28 cm", category: "Watercolour", collection: "atmospheres", price: 300, status: "available", printable: false, image: "mangrove-dusk", themes: ["foliage", "dusk"],
    story: "A watercolour made again for practice — bare, twisting trees against a sky that kept pink, blue and green all at once.",
    description: "Bare, twisting branches against a shifting sky. Ink drawn into damp watercolour so the trees bleed slightly into the wash." },
  { slug: "wide-sky-low-shore", title: "Wide Sky, Low Shore", year: 2024, medium: "Acrylic on canvas board", size: "30 × 40 cm", category: "Acrylic", collection: "water-and-light", price: 340, status: "available", printable: false, image: "wide-sky-shore", themes: ["water"],
    story: "An acrylic inspired by the beaches of Goa — nine parts sky, one part shore, and figures that are barely marks.",
    description: "A tall acrylic study on canvas board where cloud takes almost the whole picture and a thin band of sand and shallow water holds the bottom edge." },
  { slug: "watermelon", title: "Watermelon", year: 2025, medium: "Watercolour on paper", size: "18 × 24 cm", category: "Watercolour", collection: "table-studies", price: 170, status: "available", printable: false, image: "watermelon-slices", themes: ["still-life"],
    story: "Two wedges and their shadow. Nothing else needed to be in the picture.",
    description: "Two cut wedges on bare paper, the rind painted in one green run and the flesh built in three reds so the seeds sit inside the colour, not on top of it." },
  { slug: "grapes-on-the-vine", title: "Grapes on the Vine", year: 2025, medium: "Watercolour on paper", size: "18 × 24 cm", category: "Watercolour", collection: "table-studies", price: 190, status: "available", printable: false, image: "grapes-on-the-vine", themes: ["still-life"],
    story: "Twenty small spheres, each one holding a different amount of light.",
    description: "A bunch of red grapes over a soft violet wash, every berry glazed several times so the darkest fruit still reads as translucent." },
  { slug: "iced-lime", title: "Iced Lime", year: 2025, medium: "Watercolour on paper", size: "18 × 24 cm", category: "Watercolour", collection: "table-studies", price: 200, status: "available", printable: false, image: "iced-lime", themes: ["still-life"],
    story: "Glass, ice and citrus — three ways of being transparent in the same small painting.",
    description: "A tumbler of iced lime with mint and a wedge of watermelon on the rim, standing in its own wet reflection on a green-grey table." },
  { slug: "limes", title: "Limes", year: 2025, medium: "Watercolour on paper", size: "24 × 18 cm", category: "Watercolour", collection: "table-studies", price: 180, status: "available", printable: false, image: "limes", themes: ["still-life"],
    story: "Cut once, and the whole inside of the fruit becomes a small piece of architecture.",
    description: "One whole lime and two halves on a grey wash, the segments drawn out with the tip of the brush and left unpainted where the pith catches the light." },
  { slug: "cow-and-calf", title: "Cow and Calf", year: 2024, medium: "Charcoal powder on paper", size: "56 × 43 cm", category: "Charcoal", collection: "portraits-and-figures", price: 480, status: "available", printable: true, image: "cow-and-calf", themes: [],
    story: "A mother and her calf — this drawing is about a mother's emotion, held in that one point of contact.",
    description: "A large charcoal powder drawing of a cow and her calf, built from soft graded tone with no hard outline. The light is held back in the paper itself." },
  { slug: "jetty-at-sunset", title: "Jetty at Sunset", year: 2024, medium: "Watercolour on paper", size: "38 × 28 cm", category: "Watercolour", collection: "water-and-light", price: 340, status: "available", printable: true, image: "jetty-at-sunset", themes: ["water", "dusk"],
    story: "A watercolour of the evening sunset — painted quickly, while the light was leaving.",
    description: "A wooden jetty running out into still water under an orange and violet sky, with a canopy of dark leaves overhead. Wet-on-wet sky, then the jetty drawn back in with a dry brush." },
  { slug: "river-through-pines", title: "River Through Pines", year: 2023, medium: "Acrylic on canvas", size: "50 × 40 cm", category: "Acrylic", collection: "water-and-light", price: 520, status: "available", printable: false, image: "river-through-pines", themes: ["water", "foliage"],
    story: "A block painting built with a non-mixing colour technique — every stone a flat shape of its own colour, and the river assembled out of them.",
    description: "A block-painting landscape in non-mixing colours — pine silhouettes, a warm ochre sky and a river built from faceted blocks of blue, teal and rust." },
  { slug: "unbound", title: "Unbound", year: 2024, medium: "Watercolour on paper", size: "42 × 30 cm", category: "Watercolour", collection: "portraits-and-figures", price: 380, status: "available", printable: true, image: "unbound", themes: [],
    story: "A face at rest, and hair that refuses to be. The two halves of the same mood.",
    description: "A watercolour figure study — a head tilted back into a grey wash while dark, coiling strands of hair rise and spread across the sheet." },
  { slug: "child-in-pink", hidden: true, title: "Child in Pink", year: 2024, medium: "Coloured pencil on paper", size: "30 × 21 cm", category: "Coloured Pencil", collection: "portraits-and-figures", price: null, status: "sold", printable: false, image: "child-in-pink", themes: [], note: "Commissioned portrait",
    story: "A commissioned portrait. The tulle took longer than the face did.",
    description: "A coloured pencil portrait of a small child in a black and pink party dress, layered and burnished so the net skirt keeps its transparency." },
  { slug: "leo", hidden: true, title: "Leo", year: 2023, medium: "Acrylic on fabric", size: "60 × 46 cm", category: "Acrylic", collection: "atmospheres", price: 400, status: "available", printable: true, image: "leo-constellation", themes: [],
    story: "A night sky painted on cloth, with the constellation left open in white so it reads as light rather than paint.",
    description: "Acrylic on fabric: a galaxy disc of red, violet and blue inside a black ring, with a lion silhouette, its constellation lines, and a burst of gold rays radiating outward." },
  { slug: "avocado", title: "Avocado", year: 2025, medium: "Watercolour on cold-pressed paper", size: "21 × 15 cm", category: "Watercolour", collection: "table-studies", price: 220, status: "available", printable: true, image: "avocado-study", themes: ["still-life"],
    story: "One half of an avocado, and a shadow that turned out to be the more interesting subject.",
    description: "A watercolour study of a halved avocado with its stone, sitting in a long soft shadow over lilac and green splash marks." },
  { slug: "stag-in-the-mist", title: "Stag in the Mist", year: 2024, medium: "Watercolour on paper", size: "38 × 28 cm", category: "Watercolour", collection: "atmospheres", price: 340, status: "available", printable: false, image: "stag-in-mist", themes: ["foliage"],
    story: "The mountains were painted into soaking paper and left alone; the stag was the only thing drawn with a dry brush.",
    description: "A watercolour of a stag standing at the edge of a pine wood, with layered blue mountains dissolving into mist behind him." },
  { slug: "garden-path", title: "Garden Path", year: 2025, medium: "Acrylic on canvas", size: "45 × 35 cm", category: "Acrylic", collection: "water-and-light", price: 520, status: "available", printable: false, image: "garden-path", themes: ["foliage"],
    story: "Painted for the sky first. The path and the flowerbeds arrived afterwards, to give the clouds somewhere to fall.",
    description: "An acrylic landscape of a curving garden path between flowering beds, dark pines to one side and a tall summer sky of stacked cloud above." },
  { slug: "straw-hat", hidden: true, title: "Straw Hat", year: 2024, medium: "Acrylic on canvas", size: "40 × 30 cm", category: "Acrylic", collection: "portraits-and-figures", price: 450, status: "available", printable: false, image: "straw-hat-dream", themes: [],
    story: "A commission painted flat and bold, with the sky kept soft so the figure could stay sharp.",
    description: "An acrylic portrait on canvas of a figure with a raised fist and a straw hat at his back, set against a painted blue sky with cumulus clouds." },
  { slug: "forest-stream", hidden: true, title: "Forest Stream", year: 2016, medium: "Poster colour on paper", size: "50 × 30 cm", category: "Poster Colour", collection: "the-archive", price: null, status: "archive", printable: false, image: "forest-stream", themes: ["water", "foliage"],
    story: "One of my first poster colour paintings, made back in my school days.",
    description: "An early poster colour painting of a stream running through a forest." },
  { slug: "cottage-by-the-bridge", hidden: true, title: "Cottage by the Bridge", year: 2022, medium: "Watercolour on paper", size: "36 × 28 cm", category: "Watercolour", collection: "the-archive", price: null, status: "sold", printable: false, image: "cottage-bridge", themes: ["water"],
    story: "An early painting, kept because the water under the bridge is the first passage I remember getting right.",
    description: "An early watercolour of a cottage beside a small bridge over running water." },
];

export const featuredSlug = "magnolia-nocturne";
export const availableNow = ["sunset-tide", "magnolia-nocturne", "the-light-i-almost-missed", "cascade"];
export const selectedSlugs = ["magnolia-nocturne", "the-light-i-almost-missed", "cascade", "leaf-canopy", "jetty-at-sunset"];

export function visibleArtworks(list: Artwork[] = artworks): Artwork[] {
  return list.filter((a) => !a.hidden);
}

export function isHiddenArtwork(slug: string): boolean {
  return artworks.some((a) => a.slug === slug && a.hidden === true);
}

export function getArtwork(slug: string): Artwork | undefined {
  return visibleArtworks().find((a) => a.slug === slug);
}
export function pick(slugs: string[]): Artwork[] {
  return slugs.map(getArtwork).filter((a): a is Artwork => !!a);
}

/* ------------------------------------------------------------------
 * EDIT ME — mood tags for the "Find a painting for you" picker.
 * One of "calm" | "warm" | "dramatic" per artwork slug, chosen from each description.
 * ------------------------------------------------------------------ */
export type Mood = "calm" | "warm" | "dramatic";
export const moods: Record<string, Mood> = {
  "magnolia-nocturne": "dramatic",
  "the-light-i-almost-missed": "dramatic",
  "sunset-tide": "warm",
  "coffee-between-continents": "warm",
  "lakeside-banyan": "calm",
  "water-conservation": "dramatic",
  "cascade": "dramatic",
  "leaf-canopy": "calm",
  "lime-slices": "calm",
  "mangrove-at-dusk": "dramatic",
  "wide-sky-low-shore": "calm",
  "watermelon": "warm",
  "grapes-on-the-vine": "warm",
  "iced-lime": "calm",
  "limes": "calm",
  "cow-and-calf": "calm",
  "jetty-at-sunset": "warm",
  "river-through-pines": "warm",
  "unbound": "dramatic",
  "child-in-pink": "warm",
  "leo": "dramatic",
  "avocado": "calm",
  "stag-in-the-mist": "calm",
  "garden-path": "calm",
  "straw-hat": "warm",
  "forest-stream": "calm",
  "cottage-by-the-bridge": "calm",
};

/** EDIT ME — one-line fun fact per artwork, shortened from its story. Shown on hover/tap. */
export const funFacts: Record<string, string> = {
  "the-light-i-almost-missed": "Poured acrylic that swirls like a nebula",
  "magnolia-nocturne": "Luminous white petals against a deep blue evening ground",
  "sunset-tide": "All scattered light, horizon to shore",
  "coffee-between-continents": "My largest canvas — painted for Café Amate, Dresden",
  "lakeside-banyan": "Painted while I was still learning watercolour",
  "water-conservation": "A university piece about saving water",
  "cascade": "The falling water was reworked until it broke right",
  "leaf-canopy": "The whole pattern is one single colour",
  "lime-slices": "Painted during the 2020 lockdown",
  "mangrove-at-dusk": "A sky that kept pink, blue and green at once",
  "wide-sky-low-shore": "Inspired by the beaches of Goa",
  "watermelon": "Two wedges and their shadow — nothing else",
  "grapes-on-the-vine": "Twenty spheres, each holding different light",
  "iced-lime": "Three kinds of transparent in one painting",
  "limes": "Cut once, the fruit becomes architecture",
  "cow-and-calf": "About a mother's emotion",
  "jetty-at-sunset": "Painted fast, while the light was leaving",
  "river-through-pines": "Every stone is one unmixed colour",
  "unbound": "A face at rest, hair that refuses to be",
  "child-in-pink": "The tulle took longer than the face",
  "leo": "A constellation painted on cloth",
  "avocado": "The shadow became the real subject",
  "stag-in-the-mist": "Only the stag was painted with a dry brush",
  "garden-path": "Painted for the sky first",
  "straw-hat": "Flat and bold, with a soft sky",
  "forest-stream": "One of my first poster colour paintings",
  "cottage-by-the-bridge": "The first water I remember getting right",
};
