export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.title': 'Santiago Jimenez Giraldo',
    'site.description':
      'Notes on systems, Zig, databases, distributed systems, formal verification and life in Galicia.',
    'nav.posts': 'posts',
    'nav.about': 'about',
    'nav.uses': 'uses',
    'nav.rss': 'rss',
    'uses.description': 'The hardware, software and tools I use every day.',
    'uses.intro':
      'The hardware, software and tools I use day to day. It’s a living list, inspired by uses.tech.',
    'home.intro':
      "Hi, I'm Santiago Jimenez Giraldo, a Colombian software builder living in A Coruña. I write about systems programming, databases, distributed systems and whatever I'm tinkering with.",
    'home.latest': 'latest posts',
    'home.empty': 'Nothing here yet.',
    'post.published': 'published',
    'post.updated': 'updated',
    'post.back': 'cd ..',
    'post.minutes': 'min read',
    'post.translation': 'leer en español',
    'nav.search': 'search',
    'search.label': 'Search posts',
    'search.placeholder': 'grep -ri …',
    'search.hint': 'Press / anywhere to search.',
    'search.empty': 'No matches.',
    'search.one': 'match',
    'search.many': 'matches',
    'search.unavailable': 'The search index is built by `bun run build`; it is not available in dev.',
    'search.description': 'Search posts and pages.',
    'theme.toggle': 'dark theme',
    'a11y.skip': 'skip to content',
    'notfound.title': '404: not found',
    'notfound.body': 'No such file or directory',
    'notfound.home': 'cd ~',
  },
  es: {
    'site.title': 'Santiago Jimenez Giraldo',
    'site.description':
      'Notas sobre sistemas, Zig, bases de datos, sistemas distribuidos, verificación formal y la vida en Galicia.',
    'nav.posts': 'posts',
    'nav.about': 'sobre mí',
    'nav.uses': 'uses',
    'nav.rss': 'rss',
    'uses.description': 'El hardware, software y herramientas que uso a diario.',
    'uses.intro':
      'El hardware, software y herramientas que uso en el día a día. Es una lista viva, inspirada en uses.tech.',
    'home.intro':
      'Hola, soy Santiago Jimenez Giraldo, colombiano viviendo en A Coruña. Construyo software y escribo sobre programación de sistemas, bases de datos, sistemas distribuidos y lo que sea que esté trasteando.',
    'home.latest': 'últimos posts',
    'home.empty': 'Todavía no hay nada aquí.',
    'post.published': 'publicado',
    'post.updated': 'actualizado',
    'post.back': 'cd ..',
    'post.minutes': 'min de lectura',
    'post.translation': 'read in English',
    'nav.search': 'buscar',
    'search.label': 'Buscar posts',
    'search.placeholder': 'grep -ri …',
    'search.hint': 'Pulsa / en cualquier página para buscar.',
    'search.empty': 'Sin resultados.',
    'search.one': 'resultado',
    'search.many': 'resultados',
    'search.unavailable': 'El índice de búsqueda se genera con `bun run build`; no está disponible en dev.',
    'search.description': 'Buscar posts y páginas.',
    'theme.toggle': 'tema oscuro',
    'a11y.skip': 'saltar al contenido',
    'notfound.title': '404: no encontrado',
    'notfound.body': 'No existe el archivo o el directorio',
    'notfound.home': 'cd ~',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Prefix a path with the locale (the default locale has no prefix). */
export function localePath(lang: Lang, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
}
