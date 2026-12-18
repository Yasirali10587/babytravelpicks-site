import satori from 'satori';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));

let fonts: any[] | undefined;
function loadFonts() {
  fonts ??= [
    { name: 'Fraunces', data: font('@fontsource/fraunces', 'fraunces-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Jakarta', data: font('@fontsource/plus-jakarta-sans', 'plus-jakarta-sans-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Jakarta', data: font('@fontsource/plus-jakarta-sans', 'plus-jakarta-sans-latin-700-normal.woff'), weight: 700, style: 'normal' },
  ];
  return fonts;
}

const h = (type: string, props: Record<string, unknown>, ...children: unknown[]) => ({
  type, props: { ...props, children: children.length === 1 ? children[0] : children },
});

export async function ogImage(opts: { title: string; kicker?: string }): Promise<Buffer> {
  const { title, kicker = 'Baby travel gear guides' } = opts;
  const size = title.length > 70 ? 54 : title.length > 45 ? 62 : 72;
  const tree = h('div', {
    style: { width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', padding: 72, background: '#fbf8f3', fontFamily: 'Jakarta', position: 'relative', overflow: 'hidden' },
  },
    h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 1056 } },
      h('div', { style: { display: 'flex', alignItems: 'center' } },
      h('div', { style: { width: 44, height: 44, borderRadius: 14, background: '#3d6b55', marginRight: 16 } }),
      h('div', { style: { fontFamily: 'Fraunces', fontSize: 34, color: '#1f2a37', fontWeight: 600 } }, 'BabyTravelPicks'),
      ),
      h('div', { style: { display: 'flex', fontSize: 26, color: '#566270', fontWeight: 500 } }, 'babytravelpicks.com'),
    ),
    h('div', { style: { display: 'flex', flexDirection: 'column', width: 1056, marginTop: 120 } },
      h('div', { style: { fontSize: 24, fontWeight: 700, color: '#3d6b55', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20 } }, kicker),
      h('div', { style: { fontFamily: 'Fraunces', fontSize: size, lineHeight: 1.12, color: '#1f2a37', fontWeight: 600, width: 1056 } }, title),
    ),
    h('div', { style: { position: 'absolute', right: -90, bottom: -90, width: 360, height: 360, borderRadius: 360, background: '#e6efe9' } }),
  );
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
