import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { STUDIO_CONFIG, buildCanonicalUrl } from '../config/studio';

interface DocumentMetaOptions {
  readonly title: string;
  readonly description: string;
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function useDocumentMeta({ title, description }: DocumentMetaOptions): void {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    const canonicalUrl = buildCanonicalUrl(pathname, STUDIO_CONFIG.siteUrl);
    const ogImageUrl = buildCanonicalUrl('/og-image.svg', STUDIO_CONFIG.siteUrl);

    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[property="og:image"]', ogImageUrl);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image"]', ogImageUrl);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [title, description, pathname]);
}
