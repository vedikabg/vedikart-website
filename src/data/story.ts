// Story chapters — full original text lives in `paras`; `line` is the short version shown by default.
export interface Chapter { n: string; kicker: string; title: string; line: string; works: string[]; paras: string[] }

export const chapters: Chapter[] = [
  { n: "01", line: `I grew up around water — and learned to let it move the paint.`, kicker: "Where the looking began", title: "Water first", works: ["lakeside-banyan", "wide-sky-low-shore"], paras: [
    "I grew up where water is never scenery. It is the thing you plan a day around — the lake at dawn, the river that changes the road, the puddle that holds a whole sky after rain. Long before I understood anything about painting, I was already collecting those reflections without meaning to.",
    "The first works that stayed with me were the ones where I stopped describing a place and simply let the water on the paper do what water does. Spreading, pooling, taking the pigment somewhere I had not planned. That is still the moment a painting becomes worth keeping."] },
  { n: "02", line: `One cut lime, for as long as it took. Pencil taught me patience.`, kicker: "Learning patience", title: "The patience of a lime", works: ["lime-slices", "limes", "grapes-on-the-vine"], paras: [
    "At some point the wide views stopped being enough and I wanted the opposite: one lime, cut open, on a table, for as long as it took. Coloured pencil is an unforgiving teacher. You cannot recover a mark, so you learn to look properly before your hand moves.",
    "Those sittings changed how I paint everything else. A wash laid after months of burnishing pencil carries a different kind of attention in it. Close looking turned out not to be about the subject at all — it is a discipline you carry back to the wide view."] },
  { n: "03", line: `Painted fast into damp paper, before the light is gone.`, kicker: "Letting go", title: "The hour before dark", works: ["mangrove-at-dusk", "leaf-canopy"], paras: [
    "Dusk is the honest hour. There is not enough light left to be precise, so the picture has to be made of weather instead of detail. These works are painted fast, into damp paper, while the pigment can still move.",
    "I have learned not to fight that. Ink dropped into a wet wash will bleed exactly as far as it wants to. The skill is knowing when to stop touching it — to leave the accident intact rather than correct it into something dead."] },
  { n: "04", line: `A painting is finished once it lives in someone's room.`, kicker: "What the work is for", title: "Making room for someone else's light", works: ["cascade", "garden-path"], paras: [
    "A painting only finishes when it is living somewhere. What I care about now is the long argument between a work and the room it enters: how the light in that room falls across the surface, whether the scale holds from a doorway, whether the colour still sings next to the thing it hangs against.",
    "That is why commissions interest me. Someone brings a wall, a memory, a feeling they cannot quite name — and the piece has to be made from scratch for exactly that. It is the least solitary the studio ever gets."] },
];

