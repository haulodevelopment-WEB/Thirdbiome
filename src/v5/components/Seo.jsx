/* Dependency-free per-route SEO & Schema.org manager.
   Sets document.title, meta descriptions, canonical URLs, Open Graph,
   Twitter cards, language, Robots directives, and dynamic Schema.org JSON-LD.
   React 19 safe, cleans up route-specific tags on unmount. */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "Third Biome";
export const SITE_ORIGIN = "https://thirdbiome.com";
const DEFAULT_TITLE = "Third Biome – Science-Backed Gut Health & Postbiotics";
const DEFAULT_DESCRIPTION =
  "Discover Third Biome's science-backed approach to gut health and postbiotics. Explore Biome Balance, clinical evidence and research for digestive wellness.";
const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

function normalizePath(pathname) {
  if (!pathname || pathname === "/" || pathname === "/home-v5" || pathname === "/home-v3") {
    return "/";
  }
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
}

function resolveImageUrl(image) {
  if (!image || typeof image !== "string") return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(image)) return image;
  return `${SITE_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;
}

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, key, val] = selector.match(/\[(.+?)="(.+?)"\]/) || [];
    if (key && val) el.setAttribute(key, val);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
  return el;
}

function removeMeta(selector) {
  const el = document.head.querySelector(selector);
  if (el) el.remove();
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(schemaId, schemaData) {
  let el = document.head.querySelector(`script#${schemaId}`);
  if (!schemaData) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.setAttribute("type", "application/ld+json");
    el.setAttribute("id", schemaId);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schemaData);
}

export default function Seo({
  title,
  description,
  canonical,
  type = "website",
  image,
  article,
  schema,
  noindex = false,
  lang = "en",
}) {
  const { pathname } = useLocation();
  const cleanPath = normalizePath(pathname);
  const fullTitle = !title
    ? DEFAULT_TITLE
    : /third\s*biome/i.test(title)
      ? title
      : `${title} – ${SITE}`;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const url = canonical || `${SITE_ORIGIN}${cleanPath}`;
  const shareImage = resolveImageUrl(image);

  useEffect(() => {
    if (document.documentElement.getAttribute("lang") !== lang) {
      document.documentElement.setAttribute("lang", lang);
    }

    // 1. Page Title
    document.title = fullTitle;

    // 2. Canonical URL (self-referencing, query-stripped, trailing-slash normalized)
    setCanonical(url);

    // 3. Meta Description & Social Previews
    setMeta('meta[name="description"]', "content", metaDescription);
    setMeta('meta[property="og:site_name"]', "content", SITE);
    setMeta('meta[property="og:locale"]', "content", "en_IN");
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", metaDescription);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:type"]', "content", type);
    setMeta('meta[property="og:image"]', "content", shareImage);

    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", metaDescription);
    setMeta('meta[name="twitter:image"]', "content", shareImage);

    // 4. Article-specific Open Graph tags
    if (type === "article" && article) {
      if (article.publishedTime) {
        setMeta('meta[property="article:published_time"]', "content", article.publishedTime);
      }
      if (article.author) {
        setMeta('meta[property="article:author"]', "content", article.author);
      }
      if (article.section) {
        setMeta('meta[property="article:section"]', "content", article.section);
      }
    } else {
      removeMeta('meta[property="article:published_time"]');
      removeMeta('meta[property="article:author"]');
      removeMeta('meta[property="article:section"]');
    }

    // 5. Robots Directive (index/follow vs noindex/nofollow)
    if (noindex) {
      setMeta('meta[name="robots"]', "content", "noindex, nofollow");
      setMeta('meta[name="googlebot"]', "content", "noindex, nofollow");
    } else {
      setMeta('meta[name="robots"]', "content", DEFAULT_ROBOTS);
      setMeta('meta[name="googlebot"]', "content", "index, follow");
    }

    // 6. Dynamic JSON-LD Structured Data
    setJsonLd("dynamic-route-schema", schema || null);

    // Cleanup on unmount or route change
    return () => {
      setJsonLd("dynamic-route-schema", null);
      removeMeta('meta[property="article:published_time"]');
      removeMeta('meta[property="article:author"]');
      removeMeta('meta[property="article:section"]');
      setMeta('meta[name="robots"]', "content", DEFAULT_ROBOTS);
      setMeta('meta[name="googlebot"]', "content", "index, follow");
    };
  }, [fullTitle, metaDescription, url, type, shareImage, article, schema, noindex, lang]);

  return null;
}
