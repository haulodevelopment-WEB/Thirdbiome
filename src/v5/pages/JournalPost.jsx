import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import Seo from "../components/Seo";
import { AuthorInformation, KeyTakeaways, RelatedResearch } from "../components/aeo";
import { getBlogBySlug } from "../../services/blogService";

const monthDayYear = (iso) => {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};
const readLabel = (rt) => {
  const n = String(rt || "").match(/\d+/);
  return n ? `${n[0]} min read` : "";
};

export default function JournalPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);   // null = loading
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setPost(null);
    setFailed(false);

    const loadPost = () => {
      getBlogBySlug(slug)
        .then((res) => {
          if (cancelled) return;
          const data = res?.data;
          if (!data || String(data.status || "").toLowerCase() !== "published") {
            setPost(null);
            setFailed(true);
            return;
          }
          setFailed(false);
          setPost(data);
        })
        .catch(() => {
          if (!cancelled) {
            setPost(null);
            setFailed(true);
          }
        });
    };

    loadPost();
    window.scrollTo(0, 0);

    const onVisible = () => {
      if (document.visibilityState === "visible") loadPost();
    };
    window.addEventListener("focus", loadPost);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", loadPost);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [slug]);

  if (failed) {
    return (
      <section className="sheet sheet--pad v5-page">
        <div className="wrap" style={{ textAlign: "center", padding: "60px 0" }}>
          <h1>Article not found.</h1>
          <p style={{ margin: "14px 0 26px" }}>It may have been moved or unpublished.</p>
          <Link className="btn btn--dark" to="/journal">Back to the Journal</Link>
        </div>
      </section>
    );
  }

  const articleUrl = `https://thirdbiome.com/journal/${slug}`;
  const articleSchema = post
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt || "",
            ...(post.image ? { "image": [post.image] } : {}),
            ...(post.date ? { "datePublished": post.date } : {}),
            "author": {
              "@type": "Person",
              "name": post.author || "Third Biome Editorial",
              ...((() => {
                const a = (post.author || "").trim().toLowerCase();
                if (a === "jayavardhini") return { url: "https://thirdbiome.com/authors/jayavardhini" };
                if (a === "third biome science team") return { url: "https://thirdbiome.com/authors/third-biome-science-team" };
                return {};
              })()),
            },
            "publisher": {
              "@type": "Organization",
              "@id": "https://thirdbiome.com/#organization",
              "name": "Third Biome",
              "url": "https://thirdbiome.com/",
            },
            "mainEntityOfPage": articleUrl,
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thirdbiome.com/" },
              { "@type": "ListItem", "position": 2, "name": "Journal", "item": "https://thirdbiome.com/journal" },
              { "@type": "ListItem", "position": 3, "name": post.title, "item": articleUrl },
            ],
          },
        ],
      }
    : undefined;

  return (
    <>
      <Seo
        title={post ? `${post.title} – Third Biome Journal` : "Third Biome Journal"}
        description={post?.excerpt || "Read gut health and postbiotic research on the Third Biome Journal."}
        canonical={articleUrl}
        type={post ? "article" : "website"}
        image={post?.image}
        article={
          post
            ? {
                publishedTime: post.date,
                author: post.author,
                section: post.category,
              }
            : undefined
        }
        schema={articleSchema}
      />

      <section className="sheet sheet--pad v5-page">
        <div className="wrap v5-article__head">
          <div style={{ marginBottom: 10 }}>
            <Link className="pdp__return" to="/journal">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg> All articles
            </Link>
          </div>
          {post && (
            <>
              <span className="eyebrow" style={{ marginTop: 18 }}>{post.category}</span>
              <h1 className="v5-article__title">{post.title}</h1>
              <div className="v5-article__meta">
                <span>{post.author}</span>
                <span>·</span>
                <span>{monthDayYear(post.date)}</span>
                <span>·</span>
                <span>{readLabel(post.readTime)}</span>
              </div>
            </>
          )}
        </div>
      </section>

      {post && (
        <section className="sheet sheet--pad v5-page-body">
          <div className="wrap">
            {post.image && (
              <div className="v5-article__hero">
                <img src={post.image} alt={post.title} />
              </div>
            )}
            <article
              className="v5-article"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(post.content || "", {
                  FORBID_TAGS: ["style", "iframe", "object", "embed", "form", "input", "textarea", "button", "select"],
                  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur"],
                  ALLOW_DATA_ATTR: false,
                }),
              }}
            />
            <div className="v5-article__foot">
              <Link className="btn btn--dark" to="/products/biome-balance">Shop Biome Balance →</Link>
              <Link className="btn btn--ghost" to="/journal">More articles</Link>
            </div>

            <AuthorInformation
              name={post.author || "Third Biome Editorial"}
              affiliation="Third Biome (Aeobiome Healthcare)"
              publishedDate={post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }) : undefined}
            />

            <KeyTakeaways
              title="Article takeaways"
              items={[
                "Postbiotics deliver finished microbial metabolites such as butyrate directly to the colon without relying on live bacterial survival.",
                "Microencapsulated glycerol tributyrate (GTB™) is formulated to bypass upper-GI breakdown.",
                "Explore our peer-reviewed publications and CTRI-registered trial disclosures for full study scope and limitations.",
              ]}
            />

            <RelatedResearch
              title="Continue reading & supporting research"
              links={[
                { to: "/science", label: "Postbiotic Science", description: "What postbiotics are and how GTB™ works." },
                { to: "/evidence", label: "Clinical Evidence", description: "Trial methodology, outcomes, and limitations." },
                { to: "/scientific-publications", label: "Scientific Publications", description: "Peer-reviewed papers and DOIs." },
                { to: "/products/biome-balance", label: "Biome Balance", description: "500 mg GTB™ daily postbiotic." },
              ]}
            />
          </div>
        </section>
      )}
    </>
  );
}
