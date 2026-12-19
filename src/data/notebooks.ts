/**
 * Two notebooks: what I did at the easel, and what I was studying at my desk.
 *
 * HOW TO FILL THIS IN
 * Add an entry keyed by the painting's slug (the last part of its web address,
 * for example "sunset-tide" or "magnolia-nocturne"). Every field is optional:
 *
 *   easel: what I did at the easel for this painting, in my own words.
 *   desk:  what I was studying around the time I painted it.
 *   light: an optional one-line fact about light or physics that I have
 *          checked myself. Keep it short and accurate.
 *
 * Example (not real, do not copy as is):
 *
 *   "sunset-tide": {
 *     easel: "I painted the reflection first, then the waves over it.",
 *     desk: "Around then I was studying optics for an exam.",
 *     light: "Sunsets look red because blue light is scattered out on the long path through the air.",
 *   },
 *
 * A painting without an entry shows nothing extra on its page. Empty fields
 * are simply left out, so you can fill in one note now and the rest later.
 */
export type NotebookEntry = {
  easel?: string;
  desk?: string;
  light?: string;
};

export const notebooks: Record<string /* artwork slug */, NotebookEntry> = {};

export function getNotebook(slug: string): NotebookEntry | undefined {
  return notebooks[slug];
}
