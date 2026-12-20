// Single place for studio-wide settings. Public enquiries do not display prices.
export const site = {
  name: "Vedika",
  wordmark: "Vedikart Studio",
  tagline: "Painter · Physics Student · Dresden",
  title: "Vedika — Paintings from Dresden",
  description:
    "Original paintings, prints and commissions by Vedika — watercolour, oil, acrylic, charcoal and coloured pencil — from a small studio in Dresden.",
  // Set to the public address once published (e.g. "https://vedika.art") to enable absolute share images.
  siteUrl: "https://vedikartstudio.com",
  showPrices: false,
  currency: "EUR",
  commissionWindow: "2–10 weeks",
  replyWindow: "24 hours",
  noObligation: "No obligation. I'll reply by email.",
  sendingNote: "Sending, this can take a few seconds…",
  shippingNote: "Packed carefully, insured and shipped worldwide.",
  printTurnaround: "7–10 days",
  commissionsFrom: 250,
  email: "vedikartstudio@gmail.com",
  instagram: "@vedika.artstudio",
  instagramUrl: "https://instagram.com/vedika.artstudio",
  location: "Dresden, Germany",
  trustLine: "Ships from Dresden, Germany · insured · certificate of authenticity included with originals",
  bio: "Vedika is a visual artist and master's student in physics at TU Dresden. Her paintings move across watercolour, oil, acrylic, charcoal and coloured pencil — whatever the subject asks for. She is drawn to light on water, magnolias, tide pools, still life and landscape: subjects that reward patience and close looking.",
  statement:
    "My work comes from the same instinct that takes me to physics: a need to look closely at things that feel larger than a single moment. I paint to find out what a material can do — how water moves pigment, how oil holds depth, how charcoal carries weight. Each work is part of figuring that out.",
  philosophy:
    "I do not want to be fixed to one medium or one subject. Watercolour can stay fluid; oil can hold depth; charcoal carries emotion; pencil rewards patience. I move between them because each one shows something the others cannot.",
};

// Only confirmed profile URLs are shown on the homepage.
export const studioSocialLinks: { label: string; href: string }[] = [
  { label: "Instagram", href: site.instagramUrl },
  { label: "YouTube", href: "https://www.youtube.com/@vedikartstudio" },
];

export const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { title: "Explore", links: [{ to: "/work", label: "Portfolio" }, { to: "/prints", label: "Prints" }, { to: "/commissions", label: "Commissions" }, { to: "/journal", label: "Journal" }, { to: "/about", label: "About" }, { to: "/contact", label: "Contact" }] },
  { title: "Legal", links: [{ to: "/impressum", label: "Impressum" }, { to: "/privacy", label: "Privacy" }, { to: "/shipping", label: "Shipping & Returns" }] },
] as const;
