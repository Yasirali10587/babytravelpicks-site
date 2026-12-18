// Lists every AMAZON_LINK_ placeholder that is still in the source.
// Placeholders are hidden on the built site, so this report is how you find them.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PATTERN = /AMAZON_LINK_[A-Za-z0-9_-]+/g;
// Example names used in docs and comments, not real placeholders.
const EXAMPLES = new Set(['AMAZON_LINK_xxx', 'AMAZON_LINK_my-slug', 'AMAZON_LINK_my-product-slug']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(mdx?|astro|ts|js|mjs)$/.test(name)) out.push(p);
  }
  return out;
}

export default function placeholderReport() {
  return {
    name: 'placeholder-report',
    hooks: {
      'astro:build:start': ({ logger }) => {
        const found = new Map(); // placeholder -> Set(files)
        for (const file of walk('src')) {
          const text = readFileSync(file, 'utf8');
          for (const m of text.matchAll(PATTERN)) {
            if (EXAMPLES.has(m[0])) continue;
            if (!found.has(m[0])) found.set(m[0], new Set());
            found.get(m[0]).add(file);
          }
        }
        if (found.size === 0) {
          logger.info('No AMAZON_LINK_ placeholders left. All affiliate links are real.');
          return;
        }
        logger.warn(`${found.size} affiliate placeholder(s) still to replace (they are hidden on the live site):`);
        for (const [name, files] of [...found].sort()) {
          logger.warn(`  ${name}  ->  ${[...files].join(', ')}`);
        }
      },
    },
  };
}
