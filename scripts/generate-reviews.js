import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT, "public", "shopify-reviews.json");

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    out[key] = val;
  }
  return out;
}

function normalizeReview(item, idx) {
  const name = item.reviewer?.name || item.author || "Verified Customer";
  const initial = name.trim().charAt(0).toUpperCase() || "V";
  const location = item.reviewer?.location || item.location || "";
  const createdAt = item.created_at || new Date().toISOString().slice(0, 10);
  const pictureUrl =
    item.pictures?.[0]?.urls?.compact ||
    item.pictures?.[0]?.urls?.original ||
    null;

  return {
    id: `shopify-${item.id || idx}`,
    quote: item.body || item.title || "",
    av: initial,
    nm: name,
    vf: location ? `Verified Buyer · ${location}` : "Verified Shopify Buyer",
    rating: Number(item.rating) || 5,
    topics: ["Digestion"],
    photo: pictureUrl,
    photoCaption: `Product snapshot by ${name}`,
    createdAt: String(createdAt).slice(0, 10),
    isUserSubmitted: false,
    source: "shopify",
  };
}

async function generateReviews() {
  const localEnv = loadEnvLocal();
  const domain =
    process.env.SHOPIFY_STORE_DOMAIN ||
    process.env.VITE_SHOPIFY_STORE_DOMAIN ||
    localEnv.VITE_SHOPIFY_STORE_DOMAIN;
  const token =
    process.env.JUDGEME_API_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN ||
    process.env.VITE_JUDGEME_API_TOKEN ||
    process.env.VITE_SHOPIFY_STOREFRONT_TOKEN ||
    localEnv.VITE_JUDGEME_API_TOKEN ||
    localEnv.VITE_SHOPIFY_STOREFRONT_TOKEN;
  const productId =
    process.env.SHOPIFY_PRODUCT_ID ||
    process.env.VITE_SHOPIFY_PRODUCT_ID ||
    localEnv.VITE_SHOPIFY_PRODUCT_ID;

  if (!domain || !token || !productId) {
    console.warn("⚠ Skipping Judge.me review fetch: missing env vars.");
    return;
  }

  try {
    const params = new URLSearchParams({
      api_token: token,
      shop_domain: domain,
      external_id: productId,
      per_page: "100",
    });

    const res = await fetch(
      `https://judge.me/api/v1/reviews?${params.toString()}`,
      { headers: { Accept: "application/json" } }
    );

    if (!res.ok) {
      console.warn(`⚠ Judge.me returned HTTP ${res.status}; keeping existing reviews file if present.`);
      return;
    }

    const data = await res.json();
    const list = Array.isArray(data?.reviews) ? data.reviews : [];
    const normalized = list
      .filter((r) => r.published !== false && r.hidden !== true)
      .map(normalizeReview)
      .filter((r) => r.quote);

    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(
      OUTPUT_PATH,
      JSON.stringify({ reviews: normalized, generatedAt: new Date().toISOString() }, null, 2),
      "utf8"
    );
    console.log(`✓ Saved ${normalized.length} sanitized Judge.me reviews to ${OUTPUT_PATH}.`);
  } catch (err) {
    console.warn("⚠ Failed to fetch Judge.me reviews during prebuild:", err.message);
  }
}

generateReviews();
