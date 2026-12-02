export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const domain =
    process.env.SHOPIFY_STORE_DOMAIN || process.env.VITE_SHOPIFY_STORE_DOMAIN;
  const token =
    process.env.JUDGEME_API_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN ||
    process.env.VITE_JUDGEME_API_TOKEN ||
    process.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
  const productId =
    process.env.SHOPIFY_PRODUCT_ID || process.env.VITE_SHOPIFY_PRODUCT_ID;

  if (!domain || !token || !productId) {
    return res.status(500).json({
      error: "Judge.me environment variables are not configured on the server.",
    });
  }

  try {
    const params = new URLSearchParams({
      api_token: token,
      shop_domain: domain,
      external_id: productId,
      per_page: "100",
    });

    const upstream = await fetch(
      `https://judge.me/api/v1/reviews?${params.toString()}`,
      { headers: { Accept: "application/json" } }
    );

    if (!upstream.ok) {
      return res
        .status(upstream.status)
        .json({ error: `Judge.me returned HTTP ${upstream.status}` });
    }

    const data = await upstream.json();
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({ error: "Failed to fetch Judge.me reviews" });
  }
}
