// @ts-check
import Slugger from 'github-slugger';

/**
 * Sätteri hast plugin: gives h2–h4 a stable id and prepends an empty
 * `<a class="heading-anchor">`. CSS draws the `##` prefix inside the anchor, so
 * the markdown-style prefix is itself the permalink.
 *
 * User plugins run before Astro's own heading-ids plugin, which keeps any id
 * already present, so the ids here use the same slugger to stay identical.
 * The anchor has no text, so heading text (and Astro's collected headings)
 * stays clean.
 */
export const headingAnchors = () => {
  const slugger = new Slugger();
  return {
    name: 'heading-anchors',
    element: {
      filter: ['h2', 'h3', 'h4'],
      /**
       * @param {any} node
       * @param {import('satteri').HastVisitorContext} ctx
       */
      visit(node, ctx) {
        // Skip visually hidden headings, e.g. the GFM "Footnotes" label.
        const cls = node.properties?.className;
        if (Array.isArray(cls) ? cls.includes('sr-only') : cls === 'sr-only') return;
        const text = ctx.textContent(node);
        const existing = node.properties?.id;
        const id = typeof existing === 'string' ? existing : slugger.slug(text);
        if (typeof existing !== 'string') ctx.setProperty(node, 'id', id);
        ctx.prependChild(node, {
          type: 'element',
          tagName: 'a',
          properties: {
            className: ['heading-anchor'],
            href: `#${id}`,
            ariaLabel: `§ ${text}`,
          },
          children: [],
        });
      },
    },
  };
};
