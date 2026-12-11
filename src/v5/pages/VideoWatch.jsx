import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { RelatedResearch } from "../components/aeo";
import { IMG } from "../data/content";

const SITE = "https://thirdbiome.com";
const DEFAULT_THUMB = `${SITE}/og-image.jpg`;

function toAbs(url) {
  if (!url) return DEFAULT_THUMB;
  if (url.startsWith("http")) return url;
  return `${SITE}${url.startsWith("/") ? "" : "/"}${url}`;
}

export const VIDEO_WATCH_ITEMS = [
  {
    slug: "pooja-gowda-testimonial",
    title: "Dr. Pooja Gowda",
    role: "Wellness & Lifestyle Creator",
    badge: "Doctor Story",
    videoPath: "/assets/Influencers Video/Pooja gowda - reel.mp4",
    poster: "/og-image.jpg",
    duration: "PT1M17S",
    uploadDate: "2026-11-30T10:43:45+05:30",
    quote: "“Adding Biome Balance to my daily wellness routine made an immediate difference in bloating and daily energy.”",
    alt: "Dr. Pooja Gowda daily gut wellness reel",
  },
  {
    slug: "dr-chakradhar-testimonial",
    title: "Dr. Chakradhar",
    role: "T3B Member · 60-Day Story",
    badge: "Ayurvedic Story",
    videoPath: "/assets/Influencers Video/Chakradhar.mp4",
    poster: IMG.patChakradhar,
    duration: "PT1M13S",
    uploadDate: "2026-11-30T10:43:45+05:30",
    quote: "“Within 3 weeks, bloating and post-meal sluggishness completely disappeared. My energy levels are back.”",
    alt: "Dr. Chakradhar gut transformation story",
  },
  {
    slug: "shwetha-jain-testimonial",
    title: "Shwetha Jain",
    role: "Nutritionist & Wellness Advocate",
    badge: "Nutritionist Story",
    videoPath: "/assets/Influencers Video/Shwetha Jain.mp4",
    poster: IMG.patShweta,
    duration: "PT1M8S",
    uploadDate: "2026-11-30T10:43:45+05:30",
    quote: "“Biome Balance has become the non-negotiable anchor in my morning gut ritual. The clinical backing speaks for itself.”",
    alt: "Shwetha Jain daily morning gut ritual video",
  },
  {
    slug: "dr-shriya-jain-testimonial",
    title: "Dr. Shriya Jain",
    role: "Dental & Wellness Advocate",
    badge: "Dentist Story",
    videoPath: "/assets/Influencers Video/Shriya Jain.mp4",
    poster: "/og-image.jpg",
    duration: "PT1M10S",
    uploadDate: "2026-11-30T10:43:45+05:30",
    quote: "“No more trial-and-error with random gut supplements. This actually works with the microbiome’s natural rhythm.”",
    alt: "Dr. Shriya Jain microbiome journey video",
  },
];

export default function VideoWatch() {
  const { slug } = useParams();
  const item = VIDEO_WATCH_ITEMS.find((v) => v.slug === slug);

  if (!item) {
    return (
      <>
        <Seo title="Video Not Found" noindex />
        <section className="sheet sheet--pad v5-page">
          <div className="wrap">
            <h1>Video not found</h1>
            <p>
              <Link to="/" className="btn btn--dark">
                Back to Home
              </Link>
            </p>
          </div>
        </section>
      </>
    );
  }

  const canonicalUrl = `${SITE}/videos/${item.slug}`;
  const videoSrc = encodeURI(item.videoPath);
  const contentUrl = `${SITE}${videoSrc}`;
  const thumbnailUrl = toAbs(item.poster);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "@id": `${canonicalUrl}#video`,
        name: `${item.title} – Biome Balance Testimonial`,
        description: `${item.title} (${item.role}) shares their experience with Third Biome's Biome Balance postbiotic capsules.`,
        thumbnailUrl: [thumbnailUrl],
        contentUrl,
        uploadDate: item.uploadDate,
        duration: item.duration,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: `${item.title} Story`, item: canonicalUrl },
        ],
      },
    ],
  };

  const otherVideos = VIDEO_WATCH_ITEMS.filter((v) => v.slug !== item.slug).map((v) => ({
    to: `/videos/${v.slug}`,
    label: `${v.title} (${v.badge})`,
    description: v.role,
  }));

  return (
    <>
      <Seo
        title={`${item.title} – Biome Balance Testimonial Video`}
        description={`Watch ${item.title} (${item.role}) share their experience with Third Biome's Biome Balance postbiotic capsules.`}
        canonical={canonicalUrl}
        image={thumbnailUrl}
        type="video.other"
        schema={schema}
      />

      <section className="sheet sheet--pad v5-page" data-screen-label="Video watch page">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">{item.badge}</span>
          <h1 style={{ marginTop: 12 }}>{item.title} – Biome Balance Testimonial</h1>
          <p style={{ color: "var(--ink-soft)", marginBottom: 20 }}>
            {item.role} · Third Biome Community Story
          </p>

          <div
            style={{
              maxWidth: 420,
              margin: "0 auto 24px",
              borderRadius: "var(--r-lg)",
              overflow: "hidden",
              background: "#0d140e",
              border: "1px solid var(--line)",
            }}
          >
            <video
              key={item.slug}
              src={videoSrc}
              poster={item.poster}
              controls
              playsInline
              preload="metadata"
              width="720"
              height="1280"
              aria-label={item.alt}
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>

          <blockquote
            style={{
              background: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: "var(--r)",
              padding: "18px 22px",
              margin: "0 0 24px",
              fontSize: "1.02rem",
              lineHeight: 1.6,
              color: "var(--ink)",
            }}
          >
            {item.quote}
            <footer style={{ marginTop: 8, fontSize: ".88rem", color: "var(--ink-soft)" }}>
              — {item.title}, {item.role}
            </footer>
          </blockquote>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
            <Link to="/products/biome-balance" className="btn btn--dark">
              Explore Biome Balance →
            </Link>
            <Link to="/" className="btn">
              Back to Home
            </Link>
          </div>

          <RelatedResearch
            eyebrow="More stories"
            title="Related community testimonials"
            links={otherVideos}
          />

          <RelatedResearch
            title="Learn more about Biome Balance & postbiotics"
            links={[
              { to: "/products/biome-balance", label: "Biome Balance", description: "500 mg microencapsulated GTB™ daily postbiotic." },
              { to: "/science", label: "Postbiotic Science", description: "How targeted butyrate delivery works in the colon." },
              { to: "/evidence", label: "Clinical Evidence", description: "CTRI-registered trial overview and study disclosures." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
