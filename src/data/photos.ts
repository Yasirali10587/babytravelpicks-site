// Every site picture lives here, with alt text and credit. The /credits/ page is built from this file.
//
// HOW TO SWAP IN A REAL PHOTO (Unsplash or Pexels, free licence):
//   1. Save the photo over the file in src/assets/photos/ (same name, .jpg, at least 1500 px wide).
//   2. Add a `credit` for it below (photographer, photographer page, source, photo page).
//   3. Rewrite `alt` so it describes the real photo.
// Until a `credit` is added, the picture is listed on /credits/ as an original illustration.
import type { ImageMetadata } from 'astro';
import hero from '../assets/photos/hero.jpg';
import strollers from '../assets/photos/travel-strollers.jpg';
import carSeats from '../assets/photos/travel-car-seats.jpg';
import cribs from '../assets/photos/travel-cribs.jpg';
import carriers from '../assets/photos/baby-carriers.jpg';
import diaperBags from '../assets/photos/diaper-bags.jpg';
import checklists from '../assets/photos/checklists.jpg';

export interface Credit { author: string; authorUrl: string; source: 'Unsplash' | 'Pexels'; url: string }
export interface Photo { src: ImageMetadata; alt: string; credit?: Credit }

export const photos = {
  hero: { src: hero, alt: 'Illustration of a baby stroller on a green hill with a suitcase and an airplane in the sky' } as Photo,
  categories: {
    'travel-strollers': { src: strollers, alt: 'Illustration of a baby stroller on a green hill under a blue sky' } as Photo,
    'travel-car-seats': { src: carSeats, alt: 'Illustration of a small car with a baby inside, driving along a hill at sunset' } as Photo,
    'travel-cribs': { src: cribs, alt: 'Illustration of a baby sleeping in a travel crib under a crescent moon' } as Photo,
    'baby-carriers': { src: carriers, alt: 'Illustration of a parent carrying a baby in a soft carrier' } as Photo,
    'diaper-bags': { src: diaperBags, alt: 'Illustration of a yellow diaper backpack with a bottle in the side pocket' } as Photo,
    checklists: { src: checklists, alt: 'Illustration of a packing checklist on a clipboard with checked items and a pencil' } as Photo,
  } as Record<string, Photo>,
};
