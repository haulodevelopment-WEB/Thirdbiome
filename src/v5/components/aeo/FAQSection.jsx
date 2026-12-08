import { Link } from "react-router-dom";

/**
 * FAQSection — Accessible, semantic Q&A section for AEO.
 * Uses H2 for the section heading and H3 for each question.
 */
export default function FAQSection({
  eyebrow = "Direct answers",
  title = "Frequently asked questions",
  subtitle,
  items = [],
  id,
  className = "",
}) {
  if (!items.length) return null;

  return (
    <section
      className={`sheet sheet--pad aeo-faq ${className}`.trim()}
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      <div className="wrap">
        <div className="shead">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 id={id ? `${id}-heading` : undefined} style={{ marginTop: 14 }}>
              {title}
            </h2>
          </div>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="aeo-faq__grid">
          {items.map((item, idx) => (
            <article className="aeo-faq__card" key={item.question || idx}>
              <h3 className="aeo-faq__q">{item.question}</h3>
              <p className="aeo-faq__a">{item.answer}</p>
              {item.details && <p className="aeo-faq__details">{item.details}</p>}
              {item.links?.length > 0 && (
                <div className="aeo-faq__links">
                  {item.links.map((lnk) => (
                    <Link key={lnk.to} to={lnk.to} className="aeo-inline-link">
                      {lnk.label} →
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
