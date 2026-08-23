import { useEffect } from "react";

type PageMetaOptions = {
  title: string;
  description: string;
  canonicalPath?: string;
};

const BASE_URL = "https://influexaentertainment.com";

/**
 * Sets document title, meta description, and canonical URL for the current page.
 * Always sets a self-referencing canonical — falls back to window.location.pathname
 * when canonicalPath is not provided, ensuring every page has the correct canonical.
 * Restores defaults on unmount so navigation between pages stays correct.
 */
export function usePageMeta({ title, description, canonicalPath }: PageMetaOptions) {
  useEffect(() => {
    // Resolve canonical: explicit path or derive from current location
    const resolvedCanonicalPath = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${BASE_URL}${resolvedCanonicalPath}`;

    // Title
    const prevTitle = document.title;
    document.title = title;

    // Description
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute("content") ?? "";
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }

    // Canonical — always set a self-referencing absolute URL
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const prevCanonical = canonicalEl?.href ?? "";
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    // OG title and description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitle?.getAttribute("content") ?? "";
    if (ogTitle) ogTitle.setAttribute("content", title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    const prevOgDesc = ogDesc?.getAttribute("content") ?? "";
    if (ogDesc) ogDesc.setAttribute("content", description);

    // OG URL — always set to match canonical
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const prevOgUrl = ogUrl?.getAttribute("content") ?? "";
    if (ogUrl) {
      ogUrl.setAttribute("content", canonicalUrl);
    }

    // Twitter title and description
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    const prevTwTitle = twTitle?.getAttribute("content") ?? "";
    if (twTitle) twTitle.setAttribute("content", title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    const prevTwDesc = twDesc?.getAttribute("content") ?? "";
    if (twDesc) twDesc.setAttribute("content", description);

    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute("content", prevDesc);
      if (canonicalEl) canonicalEl.href = prevCanonical;
      if (ogTitle) ogTitle.setAttribute("content", prevOgTitle);
      if (ogDesc) ogDesc.setAttribute("content", prevOgDesc);
      if (ogUrl) ogUrl.setAttribute("content", prevOgUrl);
      if (twTitle) twTitle.setAttribute("content", prevTwTitle);
      if (twDesc) twDesc.setAttribute("content", prevTwDesc);
    };
  }, [title, description, canonicalPath]);
}
