import { visibleArtworks } from "./artworks";

export interface Collection { slug: string; number: string; title: string; cover: string; summary: string; statement: string }

export const collections: Collection[] = [
  { slug: "water-and-light", number: "01", title: "Water & Light", cover: "lakeside-banyan",
    summary: "Rivers, lakes, falling water and open sky — paintings that follow light as it moves across a surface.",
    statement: "Water is never painted as water here; it is painted as reflected light. Some of these began outdoors and were finished slowly in the studio." },
  { slug: "table-studies", number: "02", title: "Table Studies", cover: "lime-slices",
    summary: "Fruit, glass and coffee, observed close up in watercolour and coloured pencil.",
    statement: "Small subjects, long sittings. Each one is an exercise in looking properly before the brush or the pencil moves." },
  { slug: "atmospheres", number: "03", title: "Atmospheres", cover: "mangrove-dusk",
    summary: "Wet-on-wet washes, ink and foliage where weather, dusk and distance dissolve into each other.",
    statement: "Painted while the paper is still wet — the pigment is allowed to decide much of the composition." },
  { slug: "portraits-and-figures", number: "04", title: "Portraits & Figures", cover: "cow-and-calf",
    summary: "People and animals drawn from life and from photographs — charcoal, coloured pencil and watercolour.",
    statement: "Likeness is the easy part. What takes the time is the weight of a head, the softness of an ear, the moment a face stops being a drawing." },
  { slug: "the-archive", number: "", title: "The Archive", cover: "cottage-bridge",
    summary: "Earlier work, kept as a record of where the practice came from.",
    statement: "These pieces are not for sale. They stay here so the newer work can be seen against what it grew out of." },
];

export function worksIn(slug: string) {
  return visibleArtworks().filter((a) => a.collection === slug);
}
export function countIn(slug: string, list = visibleArtworks()) {
  return visibleArtworks(list).filter((a) => a.collection === slug).length;
}
export const visibleCollections = collections.filter((c) => countIn(c.slug) >= 2);

export function getCollection(slug: string) {
  return visibleCollections.find((c) => c.slug === slug);
}
