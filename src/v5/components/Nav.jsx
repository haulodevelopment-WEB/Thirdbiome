import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../cart/CartProvider";
import { NAV_LINKS, IMG } from "../data/content";
import { Arr } from "./ui";
import ScienceDirectory from "./ScienceDirectory";

/* active link helper */
const isLinkActive = (to, currentPath) => {
  if (to === "/") return currentPath === "/" || currentPath === "/home-v5";
  if (to === "/products/biome-balance") {
    return currentPath === "/products/biome-balance" || currentPath.startsWith("/products");
  }
  if (to === "/science") {
    return (
      currentPath === "/science" ||
      currentPath.startsWith("/science/") ||
      currentPath === "/scientific-publications" ||
      currentPath.startsWith("/scientific-publications/") ||
      currentPath.startsWith("/publications")
    );
  }
  return currentPath === to || currentPath.startsWith(`${to}/`);
};

const NavLink = ({ to, children, onClick, currentPath, onMouseEnter, onMouseLeave }) => {
  const active = isLinkActive(to, currentPath);
  return (
    <Link
      to={to}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={active ? "is-active" : undefined}
    >
      {children}
    </Link>
  );
};

export default function Nav() {
  const { count, openDrawer } = useCart();
  const [open, setOpen] = useState(false);
  const [scienceHover, setScienceHover] = useState(false);
  const hoverTimeoutRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    setScienceHover(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
      if (window.innerWidth <= 820) setScienceHover(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setScienceHover(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleScienceEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setScienceHover(true);
  };

  const handleScienceLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setScienceHover(false);
    }, 150);
  };

  return (
    <>
      <header className="nav">
        <div className="wrap nav__in">
          <Link className="nav__brand" to="/">
            <img className="nav__logo" src={IMG.logo} alt="Third Biome" /> Third Biome
          </Link>
          <nav className="nav__links">
            {NAV_LINKS.map(([to, label]) => (
              <NavLink
                key={label}
                to={to}
                currentPath={pathname}
                onMouseEnter={label === "Science" ? handleScienceEnter : undefined}
                onMouseLeave={label === "Science" ? handleScienceLeave : undefined}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav__right">
            <button className="nav__pill" onClick={openDrawer}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 2H2" /><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
              Cart <sup>{count}</sup>
            </button>
            <button
              className={`nav__burger${open ? " on" : ""}`}
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            ><i></i><i></i><i></i></button>
          </div>
        </div>

        <div
          className={`nav-mega-menu ${scienceHover ? "is-visible" : ""}`}
          onMouseEnter={handleScienceEnter}
          onMouseLeave={handleScienceLeave}
          role="region"
          aria-label="Science and Research Directory"
        >
          <ScienceDirectory onNavigate={() => setScienceHover(false)} />
        </div>

        {/* menu drops in just below the pill, aligned to its edges (anchored inside
            the sticky nav so it tracks the pill at any scroll position) */}
        <div className={`navmenu${open ? " on" : ""}`} aria-hidden={!open}>
          <nav className="navmenu__links">
            {NAV_LINKS.map(([to, label]) => {
              if (label === "Science") {
                return (
                  <div key={label} className="navmenu__group">
                    <NavLink to={to} currentPath={pathname} onClick={() => setOpen(false)}>
                      {label}
                    </NavLink>
                    <div className="navmenu__sublinks">
                      <Link to="/evidence" onClick={() => setOpen(false)}>
                        • Published Research (Overview &amp; Results)
                      </Link>
                      <Link to="/evidence#clinical-trial" onClick={() => setOpen(false)}>
                        • Clinical Studies (CTRI-Registered Trial)
                      </Link>
                      <Link to="/scientific-publications" onClick={() => setOpen(false)}>
                        • Scientific Publications (Review Articles)
                      </Link>
                      <Link to="/science#mechanism" onClick={() => setOpen(false)}>
                        • GTB™ Delivery Technology
                      </Link>
                    </div>
                  </div>
                );
              }
              return (
                <NavLink key={label} to={to} currentPath={pathname} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              );
            })}
            <NavLink to="/account" currentPath={pathname} onClick={() => setOpen(false)}>Account</NavLink>
          </nav>
          <Link className="btn btn--dark navmenu__cta" to="/products/biome-balance" onClick={() => setOpen(false)}>
            Shop Biome Balance <Arr />
          </Link>
        </div>
      </header>

      <div className={`navmenu-scrim${open ? " on" : ""}`} onClick={() => setOpen(false)} />
    </>
  );
}
