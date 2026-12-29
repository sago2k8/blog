import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const WIDTH = 1200;
const HEIGHT = 630;

const C = {
  bg: '#111315',
  fg: '#d8d8d2',
  muted: '#8a8f98',
  accent: '#f59e0b',
  accent2: '#5eead4',
  border: '#2a2d31',
};

const fontDir = join(process.cwd(), 'node_modules/@fontsource/jetbrains-mono/files');
const font = (subset: string, weight: 400 | 700) => ({
  name: 'JetBrains Mono',
  weight,
  style: 'normal' as const,
  data: readFileSync(join(fontDir, `jetbrains-mono-${subset}-${weight}-normal.woff2`)),
});
let fonts: ReturnType<typeof font>[] | undefined;
const loadFonts = () =>
  (fonts ??= [font('latin', 400), font('latin', 700), font('latin-ext', 400), font('latin-ext', 700)]);

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

export interface OgCard {
  /** Command shown after the prompt, e.g. `cat hello-world.md`. */
  command: string;
  title: string;
  description: string;
  /** Bottom-right line, e.g. date and reading time. */
  footer?: string;
}

/** Render a terminal-style 1200×630 Open Graph card to PNG. */
export async function renderOgImage(card: OgCard): Promise<Buffer> {
  const titleSize = card.title.length > 60 ? 52 : card.title.length > 34 ? 62 : 76;

  const tree = h(
    'div',
    {
      // Satori defaults to content-box; without border-box the padding pushes
      // the footer off the canvas.
      width: WIDTH,
      height: HEIGHT,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: C.bg,
      color: C.fg,
      fontFamily: 'JetBrains Mono',
      padding: '64px 72px',
      borderTop: `8px solid ${C.accent}`,
    },
    // prompt
    h(
      'div',
      { display: 'flex', fontSize: 28, fontWeight: 700 },
      h('span', { color: C.accent2 }, 'sago2k8'),
      h('span', { color: C.muted }, '@'),
      h('span', { color: C.accent }, 'coruña'),
      h('span', { color: C.muted }, ':~$ '),
      h('span', { color: C.fg, fontWeight: 400, marginLeft: 12 }, card.command),
    ),
    // title + description
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' },
      h(
        'div',
        { display: 'flex', fontSize: titleSize, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 },
        h('span', { color: C.muted, marginRight: 24 }, '#'),
        h('span', { display: 'flex' }, card.title),
      ),
      h(
        'div',
        { display: 'flex', fontSize: 28, color: C.muted, marginTop: 28, lineHeight: 1.45 },
        card.description,
      ),
    ),
    // footer
    h(
      'div',
      {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 24,
        color: C.muted,
        borderTop: `2px dashed ${C.border}`,
        paddingTop: 24,
      },
      h('span', {}, 'Santiago Jimenez Giraldo'),
      h('span', {}, card.footer ?? ''),
    ),
  );

  const svg = await satori(tree as never, { width: WIDTH, height: HEIGHT, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
}

/** Rasterize an SVG string to a square PNG of `size` pixels. */
export function svgToPng(svg: string, size: number): Buffer {
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}

/** Wrap a PNG in a single-image .ico container (PNG-in-ICO is valid since Vista). */
export function pngToIco(png: Buffer, size: number): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // image size
  entry.writeUInt32LE(header.length + entry.length, 12); // offset
  return Buffer.concat([header, entry, png]);
}
