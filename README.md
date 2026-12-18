# BabyTravelPicks

A small, fast website about baby travel gear. Built with Astro and Tailwind CSS.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321 in your browser.

To test the real final site:

```bash
npm run build
```

```bash
npm run preview
```

## How to add a new article

1. Make a new file in `src/content/articles/`. Name it like the web address you want.
   Example: `best-travel-strollers.mdx` becomes `/articles/best-travel-strollers/`.
2. Put this at the very top of the file:

```md
---
title: "Your Article Title"
description: "One or two sentences for Google. Under 170 letters."
date: 2026-12-20
updated: 2026-12-20
category: travel-strollers
heroImage: /images/your-image.jpg
heroImageAlt: "Short description of the image"
---
```

3. `category` must be one of: `travel-strollers`, `travel-car-seats`, `travel-cribs`, `baby-carriers`, `diaper-bags`, `checklists`.
4. Put your image in `public/images/`. Use a 1200 x 630 picture.
5. Write your article under the top block. Use `.mdx` if you want to use the building blocks below.
6. Save. The article shows up on the home page, blog list and its category page by itself.

The affiliate disclosure line at the top of each article is added automatically.

### Building blocks (components)

Put the imports under the top block, then use them anywhere in the article. See the starter article for full examples.

```mdx
import ProductCard from '../../components/ProductCard.astro';
import ComparisonTable from '../../components/ComparisonTable.astro';
import ProsCons from '../../components/ProsCons.astro';
import ChecklistBox from '../../components/ChecklistBox.astro';
import AffiliateLink from '../../components/AffiliateLink.astro';
```

- `ProductCard`: name, link, bestFor, pros, cons (optional: image, badge)
- `ComparisonTable`: columns and rows
- `ProsCons`: pros and cons lists
- `ChecklistBox`: title and items
- `AffiliateLink`: a text link for a product

All of these open links in a new tab with `rel="sponsored nofollow noopener"`. They never show prices. Please do not type prices in your articles.

## Add your real Amazon links

The starter article uses placeholders like `AMAZON_LINK_soft-baby-carrier`.
Replace each one with your real affiliate link.
To find them all, search the project for `AMAZON_LINK_`.
Also replace `AMAZON_LINK_baby-registry` in `src/lib/site.ts` (that one is used on the home page).

## Things to change once

- Email address, site text and categories: `src/lib/site.ts`
- Colors: top of `src/styles/global.css`
- Check the About and Privacy pages so they match how you really run the site.
  Keep the footer line "As an Amazon Associate I earn from qualifying purchases."

## How to put it online (deploy)

The build makes plain files in the `dist` folder. Any static host works. The easy, free way:

**Cloudflare Pages, Netlify or Vercel**
1. Put this project on GitHub.
2. In the host, choose "Import a project" and pick your repo.
3. Build command: `npm run build`
4. Output folder: `dist`
5. Deploy. Then add your domain `babytravelpicks.com` in the host's domain settings and follow the DNS steps it shows.

After it is live:
- Check `https://babytravelpicks.com/sitemap-index.xml` works.
- Add that sitemap link in Google Search Console.
