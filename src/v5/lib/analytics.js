/* Unified GA4 + Meta Pixel analytics helper.
   Every event carries the active homepage A/B variant (home_v5 / home_v3).
   GA4 is enabled when VITE_GA_MEASUREMENT_ID is configured; Meta Pixel uses window.fbq.
   Both are safe no-ops if blocked or unconfigured. */

const VARIANT_KEY = "t3b_home_variant";
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";

let gaInitialized = false;
let lastTrackedPath = "";

export function homeVariant() {
  try {
    return localStorage.getItem(VARIANT_KEY) || "unassigned";
  } catch {
    return "unassigned";
  }
}

export function initGA4() {
  if (typeof window === "undefined" || gaInitialized || !GA_MEASUREMENT_ID) return;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }
}

function sendGtag(eventName, params = {}) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function" && GA_MEASUREMENT_ID) {
      window.gtag("event", eventName, { ...params, variant: homeVariant() });
    }
  } catch {
    /* never let analytics break the app */
  }
}

/* Route-level page_view tracking (deduped per pathname) */
export function trackPageView(pathname, title) {
  if (typeof window === "undefined") return;
  const cleanPath = pathname || window.location.pathname;
  if (cleanPath === lastTrackedPath) return;
  lastTrackedPath = cleanPath;

  sendGtag("page_view", {
    page_path: cleanPath,
    page_title: title || document.title,
    page_location: `${window.location.origin}${cleanPath}`,
  });
}

const META_TO_GA4 = {
  ViewContent: "view_item",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  Purchase: "purchase",
  Lead: "generate_lead",
  Contact: "contact",
};

function buildGa4Payload(event, params) {
  const value = params.value != null ? Number(params.value) : undefined;
  const currency = params.currency || "INR";
  const quantity = Number(params.num_items || params.quantity || 1);
  const items = [
    {
      item_id: params.content_ids?.[0] || "biome-balance",
      item_name: params.content_name || "Biome Balance",
      price: value,
      quantity,
    },
  ];

  if (event === "Purchase") {
    return {
      transaction_id: params.transaction_id || `t3b_${Date.now()}`,
      currency,
      value,
      items,
    };
  }
  if (event === "ViewContent" || event === "AddToCart" || event === "InitiateCheckout") {
    return { currency, value, items };
  }
  return params;
}

/* Standard Meta + mapped GA4 event */
export function track(event, params = {}) {
  try {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", event, { ...params, variant: homeVariant() });
    }
    const gaEvent = META_TO_GA4[event];
    if (gaEvent) {
      sendGtag(gaEvent, buildGa4Payload(event, params));
    }
  } catch {
    /* never let analytics break the app */
  }
}

/* Custom Meta + GA4 event */
export function trackCustom(event, params = {}) {
  try {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("trackCustom", event, { ...params, variant: homeVariant() });
    }
    sendGtag(event, params);
  } catch {
    /* noop */
  }
}

export function trackLead(source, params = {}) {
  track("Lead", { content_name: source, ...params });
}

export function trackContact(method, params = {}) {
  track("Contact", { content_name: method, ...params });
}

export const PIXEL_PRODUCT = {
  content_ids: ["biome-balance"],
  content_name: "Biome Balance",
  content_type: "product",
  currency: "INR",
};
