import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = "https://thirdbiome.com";
const OUTPUT_FILE = path.resolve(__dirname, "../public/sitemap.xml");
const BLOG_API_URL =
  process.env.VITE_API_URL
    ? `${process.env.VITE_API_URL.replace(/\/$/, "")}/blog`
    : "https://admin.thirdbiome.com/api/v1/blog";

// Canonical, indexable public routes (excludes redirects, admin, and transactional routes)
const CORE_ROUTES = [
  { url: "/", changefreq: "weekly", priority: "1.0" },
  { url: "/products/biome-balance", changefreq: "weekly", priority: "0.95" },
  { url: "/science", changefreq: "monthly", priority: "0.9" },
  { url: "/evidence", changefreq: "monthly", priority: "0.9" },
  { url: "/scientific-publications", changefreq: "weekly", priority: "0.9" },
  { url: "/journal", changefreq: "weekly", priority: "0.85" },
  { url: "/case-studies", changefreq: "monthly", priority: "0.8" },
  { url: "/quiz", changefreq: "monthly", priority: "0.8" },
  { url: "/t3b-club", changefreq: "monthly", priority: "0.8" },
  { url: "/about", changefreq: "monthly", priority: "0.7" },
  { url: "/contact", changefreq: "monthly", priority: "0.6" },
  { url: "/careers", changefreq: "monthly", priority: "0.6" },
  { url: "/videos/pooja-gowda-testimonial", changefreq: "monthly", priority: "0.75" },
  { url: "/videos/dr-chakradhar-testimonial", changefreq: "monthly", priority: "0.75" },
  { url: "/videos/shwetha-jain-testimonial", changefreq: "monthly", priority: "0.75" },
  { url: "/videos/dr-shriya-jain-testimonial", changefreq: "monthly", priority: "0.75" },
  { url: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { url: "/terms-of-service", changefreq: "yearly", priority: "0.3" },
];

function toIsoDate(value, fallback) {
  if (!value) return fallback;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? fallback : d.toISOString().split("T")[0];
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fetchPublishedBlogs() {
  try {
    const res = await fetch(BLOG_API_URL, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.warn(`⚠ Blog API returned HTTP ${res.status}; skipping dynamic journal URLs.`);
      return [];
    }
    const json = await res.json();
    const list = Array.isArray(json?.data) ? json.data : [];
    return list.filter(
      (post) =>
        post?.slug &&
        String(post.status || "").toLowerCase() === "published"
    );
  } catch (err) {
    console.warn("⚠ Could not fetch blogs for sitemap:", err.message);
    return [];
  }
}

async function generateSitemap() {
  console.log("Generating XML Sitemap for Third Biome...");

  const publicationsModule = await import("../src/v5/data/publications.js");
  const publications = publicationsModule.PUBLICATIONS_DATA || [];
  const publishedPapers = publications.filter(
    (p) => p?.slug && p.status !== "draft" && p.status !== "unpublished"
  );

  const publishedBlogs = await fetchPublishedBlogs();
  const today = new Date().toISOString().split("T")[0];

  const seen = new Set();
  const entries = [];

  const pushEntry = (locPath, lastmod, changefreq, priority) => {
    const fullLoc = `${BASE_URL}${locPath}`;
    if (seen.has(fullLoc)) return;
    seen.add(fullLoc);
    entries.push({ loc: fullLoc, lastmod, changefreq, priority });
  };

  for (const route of CORE_ROUTES) {
    pushEntry(route.url, today, route.changefreq, route.priority);
  }

  for (const paper of publishedPapers) {
    pushEntry(
      `/scientific-publications/${paper.slug}`,
      toIsoDate(paper.publishedDate || paper.date, today),
      "monthly",
      "0.85"
    );
  }

  for (const post of publishedBlogs) {
    pushEntry(
      `/journal/${post.slug}`,
      toIsoDate(post.updatedAt || post.date, today),
      "monthly",
      "0.8"
    );
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const entry of entries) {
    xml += `  <url>\n`;
    xml += `    <loc>${escapeXml(entry.loc)}</loc>\n`;
    xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
    xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
    xml += `    <priority>${entry.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  fs.writeFileSync(OUTPUT_FILE, xml, "utf-8");
  console.log(
    `✓ Sitemap successfully generated at ${OUTPUT_FILE} (${entries.length} URLs: ${CORE_ROUTES.length} core, ${publishedPapers.length} publications, ${publishedBlogs.length} journal posts).`
  );
}

generateSitemap().catch((err) => {
  console.error("Failed to generate sitemap:", err);
  process.exit(1);
});
