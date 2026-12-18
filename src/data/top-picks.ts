// The "Top picks" on the homepage.
// - Replace the example names with the real products you recommend.
// - `link`: your affiliate link. While it starts with AMAZON_LINK_ the button is hidden.
// - `image`: ONLY an Amazon SiteStripe image link (https://...) or a file from the brand's official
//   press kit saved in src/assets/products/. Never save images from Amazon pages. Leave empty to show an icon.
// - No prices, ever.
import type { ImageMetadata } from 'astro';

export interface TopPick {
  name: string;
  bestFor: string;
  pros: [string, string];
  link: string;
  icon: string;
  tone: { bg: string; fg: string };
  image?: string | ImageMetadata;
  imageAlt?: string;
  guide?: string; // a page on this site with the full details
}

const ARTICLE = '/articles/baby-travel-checklist-flight-with-a-baby/';

export const topPicks: TopPick[] = [
  {
    name: 'Lightweight Travel Stroller',
    bestFor: 'airports and gate-checking',
    pros: ['Usually light and quick to fold', 'Easy to carry through the terminal'],
    link: 'AMAZON_LINK_lightweight-travel-stroller',
    icon: 'baby', tone: { bg: '#e4eef9', fg: '#1f4a73' }, guide: `${ARTICLE}#a-light-travel-stroller`,
  },
  {
    name: 'Soft Baby Carrier',
    bestFor: 'hands-free walking and busy terminals',
    pros: ['Frees up your hands', 'Packs small when not in use'],
    link: 'AMAZON_LINK_soft-baby-carrier',
    icon: 'heart', tone: { bg: '#fbe5ec', fg: '#842944' }, guide: `${ARTICLE}#a-baby-carrier`,
  },
  {
    name: 'Organized Travel Diaper Bag',
    bestFor: 'finding things fast in the cabin',
    pros: ['Pockets keep small things in place', 'Many styles wear as a backpack'],
    link: 'AMAZON_LINK_organized-travel-diaper-bag',
    icon: 'backpack', tone: { bg: '#fbf0c9', fg: '#664e0a' }, guide: `${ARTICLE}#a-diaper-bag-that-stays-organized`,
  },
  {
    name: 'Packing Cubes Set',
    bestFor: 'a tidy shared family suitcase',
    pros: ['Baby clothes are easy to find', 'Keeps clean and dirty items apart'],
    link: 'AMAZON_LINK_packing-cubes-set',
    icon: 'luggage', tone: { bg: '#e0f0e5', fg: '#25503a' }, guide: `${ARTICLE}#packing-cubes-and-zip-bags`,
  },
];
