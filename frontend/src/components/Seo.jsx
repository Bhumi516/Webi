import { useEffect } from 'react';
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  DEFAULT_OG_IMAGE,
} from '../config/site';

function setMeta(name, content, isProperty = false) {
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export default function Seo({
  title,
  description,
  path = '',
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  jsonLd,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} — Customize Websites for Your Business`;
    const desc = description || SITE_DESCRIPTION;
    const base = SITE_URL || window.location.origin;
    const url = `${base}${path}`;
    const imageUrl = image.startsWith('http') ? image : `${base}${image}`;

    document.title = fullTitle;
    setMeta('description', desc);
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', desc, true);
    setMeta('og:url', url, true);
    setMeta('og:site_name', SITE_NAME, true);
    setMeta('og:image', imageUrl, true);
    setMeta('og:type', 'website', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', desc);
    setMeta('twitter:image', imageUrl);
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setLink('canonical', url);

    const ldId = 'webi-json-ld';
    let script = document.getElementById(ldId);
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = ldId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, image, noIndex, jsonLd ? JSON.stringify(jsonLd) : null]);

  return null;
}
