import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
}

const DEFAULT_ORIGIN = 'https://shrey457.github.io';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Updates document title, meta description, canonical URL, and social tags
 * per route for search engines and AI crawlers executing JS.
 */
export function usePageSeo({ title, description, path = '/' }: PageSeoOptions) {
  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const origin =
      typeof window !== 'undefined' && window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost'
        ? window.location.origin
        : DEFAULT_ORIGIN;
    const canonicalUrl = `${origin}${baseUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [title, description, path]);
}
