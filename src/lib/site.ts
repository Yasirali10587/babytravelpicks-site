// One place for site-wide settings.
// The domain itself is NOT here: it comes from `site` in astro.config.mjs.

export const SITE_URL = (import.meta.env.SITE as string).replace(/\/$/, '');

export const SITE = {
  name: 'BabyTravelPicks',
  url: SITE_URL,
  tagline: 'Calm, honest baby travel gear guides',
  description:
    'Clear guides to travel strollers, travel car seats, travel cribs, baby carriers, diaper bags and packing checklists for new and expecting parents.',
  email: 'hello@babytravelpicks.com',
  // Placeholder link for the Amazon Baby Registry. Replace with your real link.
  registryLink: 'AMAZON_LINK_baby-registry',
  // Newsletter box is built but hidden. Set to true once you have a real signup form.
  newsletterEnabled: false,
  author: {
    name: 'BabyTravelPicks Editorial Team',
    blurb:
      'We research baby travel gear from manufacturer information and independent reviews, and we list the downsides as well as the good points.',
  },
} as const;

export const AFFILIATE_REL = 'sponsored nofollow noopener';

// Each topic has its own soft colour (bg = background, fg = dark text that passes WCAG AA on it).
export const CATEGORIES = [
  { slug: 'travel-strollers', name: 'Travel Strollers', icon: 'baby', blurb: 'Light, compact strollers that fold small and cope with airports.', bg: '#e4eef9', fg: '#1f4a73' },
  { slug: 'travel-car-seats', name: 'Travel Car Seats', icon: 'car', blurb: 'Car seat guides for trips, rentals and taxis.', bg: '#fde9da', fg: '#7d4017' },
  { slug: 'travel-cribs', name: 'Travel Cribs', icon: 'bed', blurb: 'Portable sleep options for hotels and relatives’ homes.', bg: '#ece8f8', fg: '#443a82' },
  { slug: 'baby-carriers', name: 'Baby Carriers', icon: 'heart', blurb: 'Hands-free ways to get through the airport and the sights.', bg: '#fbe5ec', fg: '#842944' },
  { slug: 'diaper-bags', name: 'Diaper Bags', icon: 'backpack', blurb: 'Bags that keep everything easy to find on the go.', bg: '#fbf0c9', fg: '#664e0a' },
  { slug: 'checklists', name: 'Travel Checklists', icon: 'list', blurb: 'Simple packing lists so nothing important gets left behind.', bg: '#e0f0e5', fg: '#25503a' },
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [
  (typeof CATEGORIES)[number]['slug'],
  ...(typeof CATEGORIES)[number]['slug'][],
];

/** Inline CSS variables for a category's soft colour. Use with the .cat-soft / .cat-text classes. */
export const catStyle = (c: { bg: string; fg: string }) => `--cat-bg:${c.bg};--cat-fg:${c.fg}`;

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const PAGE_SIZE = 9;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** True while a link is still the AMAZON_LINK_xxx placeholder (or empty). */
export const isPlaceholder = (href?: string) => !href || /^AMAZON_LINK_/i.test(href.trim());

/** Reading time from raw markdown/MDX body. */
export function readingTime(body = ''): number {
  const text = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[{}[\]()`*_#>"]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
