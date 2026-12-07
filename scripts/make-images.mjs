// Generates the raster images in public/ from the same fonts and colors the
// site uses: og.png (share card), icon-512.png, apple-touch-icon.png and
// favicon.ico. Run with `npm run images` after changing fonts, colors or the
// favicon. The results are committed, so a normal build does not need this.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root));
const out = (path) => new URL(`public/${path}`, root);

// Keep in step with src/styles/tokens.css.
const C = {
  black: '#0a0a0c',
  shell: '#1e1e21',
  edge: '#303032',
  phosphor: '#e9e6da',
  dim: '#a2a098',
  signal: '#3df58b',
  warm: 'rgba(255, 72, 72, 0.6)',
  cool: 'rgba(72, 220, 255, 0.6)',
};

const el = (type, style, children) => ({ type, props: { style, children } });
const row = (style, children) => el('div', { display: 'flex', alignItems: 'center', ...style }, children);
const shape = (width, height, d, fill) => ({
  type: 'svg',
  props: { width, height, viewBox: `0 0 ${width} ${height}`, children: { type: 'path', props: { d, fill } } },
});

const osd = { fontFamily: 'VT323', fontSize: 44, letterSpacing: 3, color: C.signal };

const card = el(
  'div',
  {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
    padding: '48px 64px 54px',
    backgroundColor: C.black,
    backgroundImage: 'radial-gradient(circle at 12% 30%, rgba(61, 245, 139, 0.14), rgba(61, 245, 139, 0) 60%)',
    color: C.phosphor,
    fontFamily: 'IBM Plex Sans',
  },
  [
    row({ justifyContent: 'space-between', ...osd }, [
      row({ gap: 16 }, ['PLAY', shape(22, 26, 'M0 0 L22 13 L0 26 Z', C.signal)]),
      row({}, 'SP 00:00:00:00'),
    ]),
    el('div', { display: 'flex', flexDirection: 'column' }, [
      el(
        'div',
        {
          fontFamily: 'VT323',
          fontSize: 222,
          lineHeight: 0.8,
          marginLeft: -4,
          textShadow: `-4px 0 ${C.warm}, 4px 0 ${C.cool}`,
        },
        'PARTICALMIST',
      ),
      el('div', { display: 'flex', height: 1, marginTop: 30, backgroundColor: C.edge }),
      el(
        'div',
        { marginTop: 30, maxWidth: 960, fontSize: 37, fontWeight: 600, lineHeight: 1.22, letterSpacing: -0.4 },
        'A two-person software studio. Our own products and custom software for auto dealerships.',
      ),
    ]),
    row({ gap: 14, fontFamily: 'VT323', fontSize: 38, letterSpacing: 2 }, [
      row({ padding: 8, borderRadius: 5, backgroundColor: C.shell, border: `1px solid ${C.edge}` }, [
        row({ borderRadius: 3, backgroundColor: C.phosphor, color: C.black, overflow: 'hidden' }, [
          el('div', { display: 'flex', width: 14, height: 62, backgroundColor: C.signal }),
          row({ gap: 26, padding: '0 22px 0 18px' }, [
            el('div', { display: 'flex' }, 'TAPE 001'),
            el('div', { display: 'flex' }, 'NITRUZ'),
            row({ gap: 12 }, [
              el('div', {
                display: 'flex',
                width: 18,
                height: 18,
                borderRadius: 9,
                backgroundColor: C.signal,
                border: `3px solid ${C.black}`,
              }),
              el('div', { display: 'flex' }, 'LIVE'),
            ]),
          ]),
        ]),
      ]),
      row(
        { height: 80, padding: '0 26px', borderRadius: 5, border: `2px dashed ${C.edge}`, color: C.dim },
        'TAPE 002 SLOT EMPTY',
      ),
    ]),
  ],
);

const svg = await satori(card, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'VT323', data: await read('src/assets/fonts/vt323-latin-400.woff'), weight: 400, style: 'normal' },
    { name: 'IBM Plex Sans', data: await read('src/assets/fonts/ibm-plex-sans-latin-400.woff'), weight: 400, style: 'normal' },
    { name: 'IBM Plex Sans', data: await read('src/assets/fonts/ibm-plex-sans-latin-600.woff'), weight: 600, style: 'normal' },
  ],
});

// Scanlines, the same faint texture the site lays over the page.
const scanlines =
  '<defs><pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">' +
  '<rect width="4" height="1" fill="#fff" opacity=".03"/><rect y="2" width="4" height="2" fill="#000" opacity=".2"/>' +
  '</pattern></defs><rect width="1200" height="630" fill="url(#scan)"/>';

await sharp(Buffer.from(svg.replace(/<\/svg>\s*$/, `${scanlines}</svg>`)))
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(out('og.png')));

// Icons, all drawn from public/favicon.svg.
const favicon = await read('public/favicon.svg');
const icon = (size) => sharp(favicon, { density: 600 }).resize(size, size);

await writeFile(out('icon-512.png'), await icon(512).png().toBuffer());
await writeFile(out('apple-touch-icon.png'), await icon(180).flatten({ background: C.black }).png().toBuffer());

// favicon.ico: a single 32px PNG inside an ICO container.
const png32 = await icon(32).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2); // type: icon
ico.writeUInt16LE(1, 4); // image count
ico.writeUInt8(32, 6); // width
ico.writeUInt8(32, 7); // height
ico.writeUInt16LE(1, 10); // color planes
ico.writeUInt16LE(32, 12); // bits per pixel
ico.writeUInt32LE(png32.length, 14);
ico.writeUInt32LE(22, 18); // offset of the PNG data
await writeFile(out('favicon.ico'), Buffer.concat([ico, png32]));

console.log('Wrote public/og.png, icon-512.png, apple-touch-icon.png, favicon.ico');
