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

export const CATEGORIES = [
  { slug: 'travel-strollers', name: 'Travel Strollers', icon: 'baby', blurb: 'Light, compact strollers that fold small and cope with airports.' },
  { slug: 'travel-car-seats', name: 'Travel Car Seats', icon: 'car', blurb: 'Car seat guides for trips, rentals and taxis.' },
  { slug: 'travel-cribs', name: 'Travel Cribs', icon: 'bed', blurb: 'Portable sleep options for hotels and relatives’ homes.' },
  { slug: 'baby-carriers', name: 'Baby Carriers', icon: 'heart', blurb: 'Hands-free ways to get through the airport and the sights.' },
  { slug: 'diaper-bags', name: 'Diaper Bags', icon: 'backpack', blurb: 'Bags that keep everything easy to find on the go.' },
  { slug: 'checklists', name: 'Travel Checklists', icon: 'list', blurb: 'Simple packing lists so nothing important gets left behind.' },
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [
  (typeof CATEGORIES)[number]['slug'],
  ...(typeof CATEGORIES)[number]['slug'][],
];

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
