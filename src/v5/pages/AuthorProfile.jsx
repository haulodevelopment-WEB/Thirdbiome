import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { RelatedResearch } from "../components/aeo";

const AUTHORS = {
  jayavardhini: {
    name: "JayaVardhini",
    slug: "jayavardhini",
    role: "Research & Editorial Contributor",
    affiliation: "Third Biome (Aeobiome Healthcare)",
    bio: "JayaVardhini contributes to Third Biome's science-led gut health Journal and co-authored the 2026 narrative review on the butyrate gap in Indian diets published in the International Journal of Drug Delivery Technology.",
    publication: {
      title:
        "The butyrate gap in Indian diets: fermentable substrate, colonic transit and fermentation capacity, and the missing Indian baseline — a narrative review and evidence-graded clinical framework",
      to: "/scientific-publications/butyrate-gap-indian-diets-narrative-review",
      journal: "International Journal of Drug Delivery Technology (2026)",
    },
  },
  "third-biome-science-team": {
    name: "Third Biome Science Team",
    slug: "third-biome-science-team",
    role: "Research & Formulation Team",
    affiliation: "Third Biome (Aeobiome Healthcare)",
    bio: "The Third Biome Science Team at Aeobiome Healthcare (Chennai, India) develops evidence-led gut health education and oversees research on microencapsulated glycerol tributyrate (Thirdbiome GTB™), including CTRI-registered clinical evaluations and peer-reviewed publications.",
    publication: {
      title:
        "Clinical outcomes following adjunctive use of a microencapsulated glycerol tributyrate-containing intervention in patients with irritable bowel syndrome: A retrospective case series",
      to: "/scientific-publications/microencapsulated-glycerol-tributyrate-ibs-case-series",
      journal: "International Journal of Gastroenterology Research (2026)",
    },
  },
};

export default function AuthorProfile() {
  const { slug } = useParams();
  const author = AUTHORS[(slug || "").toLowerCase()];

  if (!author) {
    return (
      <>
        <Seo title="Author Not Found" noindex />
        <section className="sheet sheet--pad v5-page">
          <div className="wrap">
            <h1>Author not found</h1>
            <p>
              <Link to="/journal" className="btn btn--dark">
                Back to Journal
              </Link>
            </p>
          </div>
        </section>
      </>
    );
  }

  const canonical = `https://thirdbiome.com/authors/${author.slug}`;

  return (
    <>
      <Seo
        title={`${author.name} – Author Profile`}
        description={author.bio}
        canonical={canonical}
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${canonical}#profile`,
              url: canonical,
              name: `${author.name} – ${author.affiliation}`,
              mainEntity: {
                "@type": "Person",
                "@id": `${canonical}#person`,
                name: author.name,
                url: canonical,
                worksFor: { "@id": "https://thirdbiome.com/#organization" },
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://thirdbiome.com/" },
                { "@type": "ListItem", position: 2, name: "Journal", item: "https://thirdbiome.com/journal" },
                { "@type": "ListItem", position: 3, name: author.name, item: canonical },
              ],
            },
          ],
        }}
      />

      <section className="sheet sheet--pad v5-page" data-screen-label="Author profile">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow">Contributor profile</span>
          <h1 style={{ marginTop: 12 }}>{author.name}</h1>
          <p style={{ color: "var(--green-d)", fontWeight: 600, marginBottom: 16 }}>
            {author.role} · {author.affiliation}
          </p>
          <p style={{ fontSize: "1.02rem", lineHeight: 1.65, color: "var(--ink-mid)" }}>
            {author.bio}
          </p>

          {author.publication && (
            <div className="aeo-citation" style={{ marginTop: 24 }}>
              <span className="eyebrow">Peer-reviewed publication</span>
              <p className="aeo-citation__text">{author.publication.title}</p>
              <div className="aeo-citation__meta">
                <span>{author.publication.journal}</span>
                <Link to={author.publication.to} className="aeo-inline-link">
                  View publication →
                </Link>
              </div>
            </div>
          )}

          <RelatedResearch
            title="Explore Third Biome"
            links={[
              { to: "/journal", label: "Gut Health Journal", description: "Read articles on postbiotics, butyrate, and digestive wellness." },
              { to: "/scientific-publications", label: "Scientific Publications", description: "Peer-reviewed case series and narrative reviews." },
              { to: "/about", label: "About Third Biome", description: "Learn about Aeobiome Healthcare and our scientific approach." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
