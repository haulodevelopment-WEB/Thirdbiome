import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { RelatedResearch } from "../components/aeo";

const VIDEO_URL = "https://thirdbiome.com/assets/Influencers%20Video/Pooja%20gowda%20-%20reel.mp4";
const VIDEO_SRC = encodeURI("/assets/Influencers Video/Pooja gowda - reel.mp4");
const THUMBNAIL_URL = "https://thirdbiome.com/og-image.jpg";
const CANONICAL_URL = "https://thirdbiome.com/videos/pooja-gowda-testimonial";

export default function VideoWatch() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "@id": `${CANONICAL_URL}#video`,
        name: "Dr. Pooja Gowda – Biome Balance Daily Gut Wellness Story",
        description:
          "Dr. Pooja Gowda (Wellness & Lifestyle Creator) shares her experience adding Biome Balance postbiotic capsules to her daily wellness routine.",
        thumbnailUrl: [THUMBNAIL_URL],
        contentUrl: VIDEO_URL,
        uploadDate: "2026-11-30T10:43:45+05:30",
        duration: "PT1M17S",
        inLanguage: "en-IN",
        publisher: { "@id": "https://thirdbiome.com/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://thirdbiome.com/" },
          { "@type": "ListItem", position: 2, name: "Dr. Pooja Gowda Story", item: CANONICAL_URL },
        ],
      },
    ],
  };

  return (
    <>
      <Seo
        title="Dr. Pooja Gowda – Biome Balance Testimonial Video"
        description="Watch Dr. Pooja Gowda share her experience adding Third Biome's Biome Balance postbiotic capsules to her daily wellness routine."
        canonical={CANONICAL_URL}
        image={THUMBNAIL_URL}
        type="video.other"
        schema={schema}
      />

      <section className="sheet sheet--pad v5-page" data-screen-label="Video watch page">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Doctor Story</span>
          <h1 style={{ marginTop: 12 }}>Dr. Pooja Gowda – Biome Balance Testimonial</h1>
          <p style={{ color: "var(--ink-soft)", marginBottom: 20 }}>
            Wellness &amp; Lifestyle Creator · Third Biome Community Story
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
              src={VIDEO_SRC}
              poster="/og-image.jpg"
              controls
              playsInline
              preload="metadata"
              width="720"
              height="1280"
              aria-label="Dr. Pooja Gowda daily gut wellness reel"
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              <source src={VIDEO_SRC} type="video/mp4" />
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
            “Adding Biome Balance to my daily wellness routine made an immediate difference in bloating and daily energy.”
            <footer style={{ marginTop: 8, fontSize: ".88rem", color: "var(--ink-soft)" }}>
              — Dr. Pooja Gowda, Wellness &amp; Lifestyle Creator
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
