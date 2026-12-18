export const SITE = {
  name: 'BabyTravelPicks',
  url: 'https://babytravelpicks.com',
  tagline: 'Calm, honest baby travel gear guides',
  description:
    'Practical guides to travel strollers, travel car seats, travel cribs, baby carriers, diaper bags and packing checklists for new and expecting parents.',
  email: 'hello@babytravelpicks.com',
  defaultOgImage: '/images/og-default.jpg',
  // Placeholder link for the Amazon Baby Registry. Replace with your real link.
  registryLink: 'AMAZON_LINK_baby-registry',
} as const;

export const AFFILIATE_REL = 'sponsored nofollow noopener';

export const CATEGORIES = [
  { slug: 'travel-strollers', name: 'Travel Strollers', icon: '🛞', blurb: 'Light, compact strollers that fold small and handle airports.' },
  { slug: 'travel-car-seats', name: 'Travel Car Seats', icon: '🚗', blurb: 'Car seat guides for trips, rentals and taxis.' },
  { slug: 'travel-cribs', name: 'Travel Cribs', icon: '🛏️', blurb: 'Portable sleep options for hotels and grandparents’ houses.' },
  { slug: 'baby-carriers', name: 'Baby Carriers', icon: '🤱', blurb: 'Hands-free ways to get through the airport and the sights.' },
  { slug: 'diaper-bags', name: 'Diaper Bags', icon: '🎒', blurb: 'Bags that keep everything easy to find on the go.' },
  { slug: 'checklists', name: 'Travel Checklists', icon: '✅', blurb: 'Simple packing lists so you do not forget the important things.' },
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [
  (typeof CATEGORIES)[number]['slug'],
  ...(typeof CATEGORIES)[number]['slug'][],
];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const PAGE_SIZE = 9;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
