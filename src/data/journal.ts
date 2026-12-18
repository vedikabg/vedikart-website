import { artworks, visibleArtworks } from "./artworks";

/*
 * JOURNAL — how to add a post:
 * 1. Copy one object in `posts` below and paste it at the top of the array.
 * 2. Give it a unique `slug` (lowercase-with-dashes; it becomes /journal/<slug>), a `title` and a `date` (YYYY-MM-DD).
 * 3. `excerpt`: one line, 25 words max. `cover`: optional artwork image key (e.g. "cascade").
 * 4. `body`: plain text; leave an empty line between paragraphs, start a line with "## " for a subheading.
 * Posts are sorted newest first automatically.
 */
export interface Post { slug: string; title: string; date: string; excerpt: string; cover?: string; body: string; tags: string[] }

/** "What I'm up to right now" — replace the bracketed placeholders. */
export const now: string[] = [
  "[Studying: …]",
  "[Painting: …]",
  "[Reading / listening: …]",
];

export const posts: Post[] = [
  {
    slug: "new-painting-the-light-i-almost-missed",
    title: "New painting: The Light I Almost Missed",
    date: "2026-12-01",
    excerpt: "A new acrylic: a lone figure at the edge of a glowing opening, under swirling reds, teals and whites.",
    cover: "the-light-i-almost-missed",
    tags: ["new work", "acrylic"],
    body: `I have a new painting to share: The Light I Almost Missed. It's a lone figure at the edge of a glowing opening, with fluid reds, teals and whites swirling overhead like a nebula.

I poured and layered acrylic in deep red, teal and white to build an arch of light around a small black silhouette, standing on a dark reflective ground and looking into the glow. [EDIT: a sentence in your own words about what this painting means to you.] It's available now - enquire if you would like it.`,
  },
];

export function publicPost(post: Post): Post {
  const artwork = artworks.find((a) => a.image === post.cover || a.slug === post.cover);
  if (!artwork || visibleArtworks([artwork]).length) return post;
  const { cover: _cover, ...withoutCover } = post;
  return withoutCover;
}

export function sortedPosts(): Post[] {
  return posts.map(publicPost).sort((a, b) => b.date.localeCompare(a.date));
}
export function latestPosts(n: number): Post[] {
  return sortedPosts().slice(0, n);
}
export function getPost(slug: string): Post | undefined {
  const post = posts.find((p) => p.slug === slug);
  return post ? publicPost(post) : undefined;
}
export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
