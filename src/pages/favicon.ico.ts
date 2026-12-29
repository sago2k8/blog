import type { APIRoute } from 'astro';
import { iconSvg } from '../lib/icon';
import { pngToIco, svgToPng } from '../lib/og';

// Fallback for clients that don't read SVG favicons (some RSS readers, old browsers).
export const GET: APIRoute = () =>
  new Response(new Uint8Array(pngToIco(svgToPng(iconSvg(), 32), 32)), {
    headers: { 'Content-Type': 'image/x-icon' },
  });
