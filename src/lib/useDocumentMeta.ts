import { useEffect } from 'react';
import { metaFor, siteUrl } from '../content/seo';

/** Keeps the title, description and canonical URL in step with client-side navigation. */
export function useDocumentMeta(path: string, override?: { title?: string; description?: string }) {
  useEffect(() => {
    const base = metaFor(path);
    const title = override?.title ?? base.title;
    const description = override?.description ?? base.description;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', siteUrl + path);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = siteUrl + path;
  }, [path, override?.title, override?.description]);
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.setAttribute('content', value);
}
