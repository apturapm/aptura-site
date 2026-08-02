import { useEffect } from 'react';

/**
 * Sets the document title, meta description, and canonical URL for the
 * lifetime of the calling component, restoring the previous values on
 * unmount. Used by pages that need their own SEO metadata in an app that
 * otherwise shares a single static index.html.
 */
export function useDocumentMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute('content') ?? '';
    descriptionTag?.setAttribute('content', description);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonicalTag?.getAttribute('href') ?? '';
    canonicalTag?.setAttribute('href', `https://apturapm.github.io${path}`);

    return () => {
      document.title = previousTitle;
      descriptionTag?.setAttribute('content', previousDescription);
      canonicalTag?.setAttribute('href', previousCanonical);
    };
  }, [title, description, path]);
}
