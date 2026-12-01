import { Link } from "react-router-dom";
import { IMG } from "../data/content";

/**
 * Shared 3-column Science & Research directory box rendered inside
 * the desktop Science hover mega-menu and at the top of the Science page.
 */
export default function ScienceDirectory({ variant = "menu", onNavigate }) {
  const handleNav = () => {
    if (onNavigate) onNavigate();
  };

  return (
    <div className={`nav-mega-menu__inner${variant === "page" ? " nav-mega-menu__inner--page" : ""}`}>
      {/* COLUMN 1: OUR SCIENCE (Visual Cards with Thumbnails) */}
      <div className="nav-mega-menu__col">
        <span className="nav-mega-menu__eyebrow">OUR SCIENCE</span>
        <div className="nav-mega-menu__items">
          <Link
            to="/science#mechanism"
            className="nav-mega-menu__card-link"
            onClick={handleNav}
          >
            <div className="nav-mega-menu__thumb">
              <img src={IMG.microbes} alt="Microbiome science" />
            </div>
            <div>
              <strong className="nav-mega-menu__title">Microbiome Science</strong>
              <p className="nav-mega-menu__desc">Postbiotic biology &amp; epithelial health.</p>
            </div>
          </Link>

          <Link
            to="/science#mechanism"
            className="nav-mega-menu__card-link"
            onClick={handleNav}
          >
            <div className="nav-mega-menu__thumb">
              <img src={IMG.blogCapsules} alt="GTB Technology" />
            </div>
            <div>
              <strong className="nav-mega-menu__title">Our Technology</strong>
              <p className="nav-mega-menu__desc">Micro-encapsulated 100% colonic release.</p>
            </div>
          </Link>

          <Link
            to="/science#comparison"
            className="nav-mega-menu__card-link"
            onClick={handleNav}
          >
            <div className="nav-mega-menu__thumb">
              <img src={IMG.blogLeaf} alt="Scientific Approach" />
            </div>
            <div>
              <strong className="nav-mega-menu__title">Scientific Approach</strong>
              <p className="nav-mega-menu__desc">Metabolite-first, precision physiology.</p>
            </div>
          </Link>
        </div>
      </div>

      {/* COLUMN 2: RESEARCH & CLINICAL STUDIES */}
      <div className="nav-mega-menu__col">
        <span className="nav-mega-menu__eyebrow">RESEARCH</span>
        <div className="nav-mega-menu__text-links">
          <Link
            to="/evidence"
            className="nav-mega-menu__text-link"
            onClick={handleNav}
          >
            <span className="nav-mega-menu__link-title">
              Published Research <span aria-hidden="true">→</span>
            </span>
            <span className="nav-mega-menu__link-sub">Overview of research findings &amp; study results.</span>
          </Link>

          <Link
            to="/evidence#clinical-trial"
            className="nav-mega-menu__text-link"
            onClick={handleNav}
          >
            <span className="nav-mega-menu__link-title">
              Clinical Studies <span aria-hidden="true">→</span>
            </span>
            <span className="nav-mega-menu__link-sub">CTRI-registered clinical trial &amp; endpoints.</span>
          </Link>

          <Link
            to="/scientific-publications"
            className="nav-mega-menu__text-link"
            onClick={handleNav}
          >
            <span className="nav-mega-menu__link-title">
              Scientific Publications <span aria-hidden="true">→</span>
            </span>
            <span className="nav-mega-menu__link-sub">Peer-reviewed literature reviews &amp; open-access DOIs.</span>
          </Link>
        </div>

        {/* Reference Registry Strip */}
        <div className="nav-mega-menu__ref-block">
          <span className="nav-mega-menu__ref-head">CLINICAL REFERENCE REGISTRY</span>
          <div className="nav-mega-menu__ref-list">
            <span>CTRI/2025/09/094597 · Randomised RCT</span>
            <span>GTB™ 500 mg · Defined Daily Molecule</span>
            <span>Gastric pH 1.5–3.5 Protected Matrix</span>
          </div>
        </div>
      </div>

      {/* COLUMN 3: FEATURED EXPLORE RESEARCH CARD */}
      <div className="nav-mega-menu__col nav-mega-menu__col--featured">
        <div className="nav-mega-menu__feat-card">
          <div className="nav-mega-menu__feat-top">
            <span className="nav-mega-menu__feat-pill">Public Research Resource</span>
            <h4 className="nav-mega-menu__feat-heading">Explore Our Research</h4>
            <p className="nav-mega-menu__feat-lead">
              Discover the scientific studies and published clinical research behind Third Biome.
            </p>
          </div>

          <div className="nav-mega-menu__feat-bottom">
            <Link
              to="/scientific-publications"
              className="nav-mega-menu__feat-btn"
              onClick={handleNav}
            >
              Explore Publications <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/evidence"
              className="nav-mega-menu__feat-secondary"
              onClick={handleNav}
            >
              View Evidence Dossier →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
