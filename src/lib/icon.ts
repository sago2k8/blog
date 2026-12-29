/**
 * The site mark: a `>_` prompt drawn with paths (no fonts needed, so it renders
 * the same everywhere, including headless builds).
 */
export function iconSvg({ rounded = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${rounded ? 6 : 0}" fill="#111315"/>
  <path d="M7 9.5 13.5 16 7 22.5" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="15.5" y="21" width="10" height="3" rx="1.5" fill="#f59e0b"/>
</svg>`;
}
