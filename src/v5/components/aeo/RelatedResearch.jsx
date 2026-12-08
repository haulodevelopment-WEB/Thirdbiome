import { Link } from "react-router-dom";

/**
 * RelatedResearch — Contextual internal-linking grid connecting
 * Product -> Science -> Evidence -> Publications -> Journal.
 */
export default function RelatedResearch({
  eyebrow = "Connected research",
  title = "Explore related science & evidence",
  links = [],
  className = "",
}) {
  if (!links.length) return null;

  return (
    <nav className={`aeo-related ${className}`.trim()} aria-label={title}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="aeo-related__title">{title}</h2>
      <div className="aeo-related__grid">
        {links.map((item) => (
          <Link className="aeo-related__card" to={item.to} key={item.to}>
            <span className="aeo-related__label">{item.label}</span>
            {item.description && <p className="aeo-related__desc">{item.description}</p>}
            <span className="aeo-related__cta">Read more →</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
