# BabyTravelPicks

A fast, calm affiliate site about baby travel gear. Built with Astro and Tailwind CSS.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321.

To test the real final site:

```bash
npm run build
```

```bash
npm run preview
```

## How to add a new article

1. Make a new file in `src/content/articles/`. The file name becomes the web address.
   Example: `best-travel-strollers.mdx` becomes `/articles/best-travel-strollers/`.
2. Put your hero picture in `src/assets/heroes/` (16:9, at least 1280 px wide).
3. Start the file with this block:

```md
---
title: "Your Article Title"
description: "One or two sentences for Google. Under 170 letters."
date: 2026-12-20
updated: 2026-12-20
category: travel-strollers
heroImage: ../../assets/heroes/your-image.jpg
heroImageAlt: "Describe the picture in one short sentence"
quickPicks:            # optional: the "Our quick picks" box (max 3)
  - label: "Best overall"
    name: "Product name"
    link: "AMAZON_LINK_product-slug"
    summary: "One short sentence."
faqs:                  # optional: FAQ accordion + FAQ schema for Google
  - q: "A question parents ask?"
    a: "A short, honest answer."
bestOfList: false      # set true for "best X" guides to add ItemList schema
---
```

4. `category` must be one of: `travel-strollers`, `travel-car-seats`, `travel-cribs`, `baby-carriers`, `diaper-bags`, `checklists`.
5. Write the article below the block. Use `##` for main headings and `###` for smaller ones. The table of contents is made for you. Do not use `#` (the title is already the H1).
6. Save. The article, its category page, related guides, the sitemap and its social-share image appear by themselves.

The affiliate disclosure line, author box, reading time and "updated" date are added automatically.

### Building blocks for `.mdx` articles

Put the imports under the top block (see the starter article for full examples):

```mdx
import ProductCard from '../../components/ProductCard.astro';
import ComparisonTable from '../../components/ComparisonTable.astro';
import ProsCons from '../../components/ProsCons.astro';
import ChecklistBox from '../../components/ChecklistBox.astro';
import AffiliateLink from '../../components/AffiliateLink.astro';
import SafetyNote from '../../components/SafetyNote.astro';
```

- `ProductCard`: name, link, bestFor, pros, cons (optional: image, badge)
- `ComparisonTable`: columns and rows
- `ProsCons`, `ChecklistBox`, `AffiliateLink`
- `SafetyNote`: use it for ANY car seat, crib or sleep safety statement. It needs `sourceName` and `sourceUrl`, so every safety line links to the manufacturer.

## Pictures and photos

All pictures are listed in `src/data/photos.ts` (homepage hero and one per topic). The article hero is set in each article's top block.
Right now these are **original illustrations**. To use real free photos from Unsplash or Pexels:

1. Download a photo and save it over the matching file in `src/assets/photos/` (same name, `.jpg`, at least 1500 px wide).
   Slots: `hero.jpg` (portrait, 5:6), and for topics `travel-strollers`, `travel-car-seats`, `travel-cribs`, `baby-carriers`, `diaper-bags`, `checklists` (landscape, 3:2).
2. In `src/data/photos.ts`, add a `credit` for that photo (photographer, photographer page, source, photo page) and rewrite `alt` to describe the real photo.
3. For an article, save the photo in `src/assets/heroes/`, set `heroImage`, `heroImageAlt` and `heroCredit` in the article's top block.

The `/credits/` page is built from this data. Astro makes the small AVIF/WebP versions for you. Only use photos with a free licence, and no brand logos or people who look like they are in an ad.

## Topics and empty pages

A topic (category) only shows up in the menu, footer, homepage, chips and sitemap when it has at least one article. Add an article with that `category` and everything appears by itself.

## Top picks on the homepage

Edit `src/data/top-picks.ts`. Replace the example products with the real ones you recommend.
- `link`: your affiliate link. The button stays hidden while it starts with `AMAZON_LINK_`.
- `image`: only an Amazon SiteStripe image link, or a file from the brand's official press kit (save it in `src/assets/products/`). Never save images from Amazon pages.
- No prices.

## Rules built into the site

- Footer on every page: "As an Amazon Associate I earn from qualifying purchases."
- All affiliate links open in a new tab with `rel="sponsored nofollow noopener"`.
- **No prices.** Please do not type prices in articles.
- **Placeholders are hidden.** Any link that still starts with `AMAZON_LINK_` shows no button and no link on the live site. The build prints a list of the placeholders that are left, with the file for each one. While running `npm run dev` you see a small "Link pending" tag so you remember.
- Safety facts about car seats and cribs: only from the manufacturer, always with a source link (`SafetyNote`).

## Add your real Amazon links

1. Run `npm run build` and read the "placeholder" list at the top.
2. Replace each `AMAZON_LINK_...` with your real link.
3. The Baby Registry link is in `src/lib/site.ts` (`registryLink`).

## Things to change once

- Email, author name and site text: `src/lib/site.ts`
- The domain: `site` in `astro.config.mjs` (everything else reads it from there)
- Colors and fonts: top of `src/styles/global.css`
- Newsletter box: built but hidden. Set `newsletterEnabled: true` in `src/lib/site.ts` after you connect a real signup form.
- Read the About and Privacy pages and make sure they match how you really work.

## Check speed and quality (Lighthouse)

```bash
npm run build
```

```bash
npm run preview
```

In a second terminal:

```bash
npx lighthouse http://localhost:4321/ --view
```

Or open the site in Chrome, press F12, choose the "Lighthouse" tab and click "Analyze page load".

## How to put it online (deploy)

The build makes plain files in the `dist` folder. Any static host works.

**Netlify, Cloudflare Pages or Vercel**
1. Put this project on GitHub.
2. In the host, choose "Import a project" and pick your repo.
3. Build command: `npm run build`
4. Output folder: `dist`
5. Deploy, then add `babytravelpicks.com` in the host's domain settings and follow its DNS steps.

After it is live, open `https://babytravelpicks.com/sitemap-index.xml` and add it in Google Search Console.

## Credits

Illustrations are original drawings made for this site. Fonts (Plus Jakarta Sans, Fraunces) are open source and self-hosted. Icons are from Lucide.
