function safeImageUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
}

/**
 * Normalizes a raw Judge.me / Shopify review object into the shape expected by ProductReviews.
 */
function normalizeShopifyReview(item, idx) {
  const name = item.reviewer?.name || item.author || item.nm || "Verified Customer";
  const initial = name.trim().charAt(0).toUpperCase() || "V";
  const location = item.reviewer?.location || item.location || "";
  const createdAt = item.created_at || item.createdAt || new Date().toISOString().slice(0, 10);
  const pictureUrl = safeImageUrl(
    item.pictures?.[0]?.urls?.compact || item.pictures?.[0]?.urls?.original || item.photo || item.image_url
  );

  return {
    id: `shopify-${item.id || idx}`,
    quote: item.body || item.title || item.content || item.quote || "",
    av: initial,
    nm: name,
    vf: location ? `Verified Buyer · ${location}` : "Verified Shopify Buyer",
    rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
    topics: Array.isArray(item.topics) && item.topics.length ? item.topics : ["Digestion"],
    photo: pictureUrl,
    photoCaption: `Product snapshot by ${name}`,
    createdAt: String(createdAt).slice(0, 10),
    isUserSubmitted: false,
    source: "shopify",
  };
}


/**
 * Fetches live product reviews from Judge.me (Shopify) API without exposing any API tokens in the client bundle.
 * 1. Reads prebuild static `/shopify-reviews.json` (same-origin, zero CORS/tokens, works on GitHub Pages).
 * 2. Falls back to `/api/judgeme/reviews` (Vercel serverless proxy where tokens stay server-side).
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

    const res = await fetch("/api/judgeme/reviews").catch(() => null);
    const isJson = res && res.ok && res.headers.get("content-type")?.includes("application/json");

    if (!isJson) {
      console.warn("[ShopifyReviews] /shopify-reviews.json and /api/judgeme/reviews unavailable.");
      return null;
    }

    const json = await res.json();
    const list = json?.reviews;
    if (!Array.isArray(list) || list.length === 0) {
      console.warn("[ShopifyReviews] Judge.me returned 0 reviews.");
      return null;
    }


    return list.map(normalizeShopifyReview).filter((r) => r.quote);
  } catch (err) {
    console.warn("[ShopifyReviews] Failed to fetch Judge.me reviews:", err);
    return null;
  }
}
