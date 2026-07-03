export const SITE_NAME = 'Webi';

export const SITE_TAGLINE = 'Customize Websites for Your Business';

export const SITE_DESCRIPTION =
  'Webi helps businesses customize websites tailored to their brand and goals. Professional web design and development — discuss your project and get a custom site built for you.';

export const SITE_KEYWORDS =
  'Webi, customize websites, custom websites, website customization, web design agency, tailored websites, business websites';

export const SITE_URL =
  import.meta.env.VITE_SITE_URL ||
  (typeof window !== 'undefined' ? window.location.origin : '');

export const DEFAULT_OG_IMAGE = '/og-image.svg';

export const PUBLIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/portfolio', changefreq: 'weekly', priority: '0.8' },
  { path: '/start-project', changefreq: 'monthly', priority: '0.9' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
];
