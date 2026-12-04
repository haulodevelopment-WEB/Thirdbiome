import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AnnouncementBar from "./AnnouncementBar";
import Nav from "./Nav";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import Popup from "./Popup";
import TibbyFloatingBot from "./TibbyFloatingBot";
import { useCart } from "../cart/CartProvider";
import { useReveal } from "./ui";
import { initGA4, trackPageView } from "../lib/analytics";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { toast } = useCart();
  useReveal(pathname);

  useEffect(() => {
    initGA4();
  }, []);

  /* scroll to top on route change; honour in-page hashes; track page_view after Seo updates title */
  useEffect(() => {
    const timer = setTimeout(() => {
      trackPageView(pathname, document.title);
    }, 0);
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView({ behavior: "smooth" }); return () => clearTimeout(timer); }
    }
    window.scrollTo(0, 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <>
      <AnnouncementBar />
      <div className="app">
        <div className="stack">
          <Nav />
          <Outlet />
          <Footer />
        </div>
        <CartDrawer />
        <Popup />
        <TibbyFloatingBot />
        <div className={`toast${toast ? " on" : ""}`}>{toast || "Added to cart ✓"}</div>
        {/* production services report errors via react-toastify (v11 injects its own styles) */}
        <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar theme="colored" />
      </div>
    </>
  );
}
