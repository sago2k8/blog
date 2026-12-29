import type { APIRoute } from 'astro';
import { iconSvg } from '../lib/icon';
import { svgToPng } from '../lib/og';

// iOS applies its own rounded mask, so the icon is full-bleed and opaque.
export const GET: APIRoute = () =>
  new Response(new Uint8Array(svgToPng(iconSvg({ rounded: false }), 180)), {
    headers: { 'Content-Type': 'image/png' },
  });
