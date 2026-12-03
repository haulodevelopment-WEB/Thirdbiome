const DUMMY_TOKEN = "dummy_shopify_api_key_replace_me";

/**
 * Normalizes a raw Judge.me / Shopify review object into the shape expected by ProductReviews.
 */
function normalizeShopifyReview(item, idx) {
  const name = item.reviewer?.name || item.author || item.nm || "Verified Customer";
  const initial = name.trim().charAt(0).toUpperCase() || "V";
  const location = item.reviewer?.location || item.location || "";
  const createdAt = item.created_at || item.createdAt || new Date().toISOString().slice(0, 10);
  const pictureUrl = item.pictures?.[0]?.urls?.compact || item.pictures?.[0]?.urls?.original || item.photo || item.image_url || null;

  return {
    id: `shopify-${item.id || idx}`,
    quote: item.body || item.title || item.content || item.quote || "",
    av: initial,
    nm: name,
    vf: location ? `Verified Buyer · ${location}` : "Verified Shopify Buyer",
    rating: Number(item.rating) || 5,
    topics: Array.isArray(item.topics) && item.topics.length ? item.topics : ["Digestion"],
    photo: pictureUrl,
    photoCaption: `Product snapshot by ${name}`,
    createdAt: String(createdAt).slice(0, 10),
    isUserSubmitted: false,
    source: "shopify",
  };
}


/**
 * Fetches live product reviews from Judge.me (Shopify) API.
 * 1. Reads prebuild static `/shopify-reviews.json` (same-origin, zero CORS/tokens, works on GitHub Pages).
 * 2. Falls back to `/api/judgeme/reviews` (Vercel serverless proxy or Vite dev proxy).
 */
export async function fetchShopifyReviews() {
  try {
    const staticRes = await fetch("/shopify-reviews.json").catch(() => null);
    if (staticRes && staticRes.ok && staticRes.headers.get("content-type")?.includes("application/json")) {
      const staticJson = await staticRes.json().catch(() => null);
      const staticList = staticJson?.reviews;
      if (Array.isArray(staticList) && staticList.length > 0) {
        return staticList.map((item, idx) =>
          item.quote && item.nm ? item : normalizeShopifyReview(item, idx)
        ).filter((r) => r.quote);
      }
    }

    let res = await fetch("/api/judgeme/reviews").catch(() => null);
    let isJson = res && res.ok && res.headers.get("content-type")?.includes("application/json");

    if (!isJson) {
      const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
      const token = import.meta.env.VITE_JUDGEME_API_TOKEN || import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
      const productId = import.meta.env.VITE_SHOPIFY_PRODUCT_ID;

      if (!domain || !token || token === DUMMY_TOKEN || !productId) {
        console.warn("[ShopifyReviews] Skipping fetch: /shopify-reviews.json and /api/judgeme/reviews unavailable.");
        return null;
      }

      const params = new URLSearchParams({
        api_token: token,
        shop_domain: domain,
        external_id: productId,
        per_page: "100",
      });

      res = await fetch(`/api/judgeme/reviews?${params.toString()}`).catch(() => null);
      isJson = res && res.ok && res.headers.get("content-type")?.includes("application/json");
      if (!isJson) res = null;
    }

    if (!res) {
      console.warn("[ShopifyReviews] Judge.me endpoints failed or returned non-JSON.");
      return null;
    }

    const json = await res.json();
    const list = json?.reviews;
    if (!Array.isArray(list) || list.length === 0) {
      console.warn("[ShopifyReviews] Judge.me returned 0 reviews for product:", productId);
      return null;
    }

    return list.map(normalizeShopifyReview).filter((r) => r.quote);
  } catch (err) {
    console.warn("[ShopifyReviews] Failed to fetch Judge.me reviews:", err);
    return null;
  }
}
