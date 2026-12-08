export const SITE_ORIGIN = "https://thirdbiome.com";
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Third Biome",
    legalName: "Aeobiome Healthcare",
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/biome_favicon.svg`,
    description:
      "India's proprietary precision postbiotic brand, formulated by doctors and backed by a CTRI-registered clinical trial.",
    foundingLocation: "Chennai, India",
    contactPoint: {
      "@type": "ContactPoint",
      email: "care@thirdbiome.com",
      contactType: "customer support",
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Third Biome",
    url: `${SITE_ORIGIN}/`,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_ORIGIN}${item.url}`,
    })),
  };
}

export function buildWebPageSchema({ url, name, description, type = "WebPage" }) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_ORIGIN}${url}`;
  return {
    "@type": type,
    "@id": `${fullUrl}#webpage`,
    url: fullUrl,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildProductSchema({ name, description, image, url, offers = [] }) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_ORIGIN}${url}`;
  return {
    "@type": "Product",
    "@id": `${fullUrl}#product`,
    name,
    description,
    image,
    brand: { "@type": "Brand", name: "Third Biome" },
    url: fullUrl,
    offers: offers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: String(o.price),
      priceCurrency: o.currency || "INR",
      availability: o.availability || "https://schema.org/InStock",
      url: fullUrl,
    })),
  };
}

export function buildBlogPostingSchema({
  url,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_ORIGIN}${url}`;
  return {
    "@type": "BlogPosting",
    "@id": `${fullUrl}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
    headline,
    description,
    image: image || `${SITE_ORIGIN}/og-image.jpg`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildScholarlyArticleSchema({
  url,
  headline,
  description,
  authors,
  journal,
  datePublished,
  doi,
  sameAs,
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_ORIGIN}${url}`;
  return {
    "@type": "ScholarlyArticle",
    "@id": `${fullUrl}#scholarly-article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
    headline,
    description,
    author: (authors || "")
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean)
      .map((name) => ({ "@type": "Person", name })),
    isPartOf: journal ? { "@type": "Periodical", name: journal } : undefined,
    datePublished,
    identifier: doi ? { "@type": "PropertyValue", propertyID: "DOI", value: doi } : undefined,
    sameAs: sameAs || undefined,
    publisher: { "@id": ORG_ID },
  };
}

export function buildCollectionPageSchema({ url, name, description, items = [] }) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_ORIGIN}${url}`;
  return {
    "@type": "CollectionPage",
    "@id": `${fullUrl}#collection`,
    url: fullUrl,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.length
      ? {
          "@type": "ItemList",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: item.url.startsWith("http") ? item.url : `${SITE_ORIGIN}${item.url}`,
            name: item.name,
          })),
        }
      : undefined,
  };
}
