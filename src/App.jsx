import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./v5/components/Layout";
import Home from "./v5/pages/Home";

const HomeV3 = lazy(() => import("./v5/pages/HomeV3"));
const ProductBiomeBalance = lazy(() => import("./v5/pages/ProductBiomeBalance"));
const Evidence = lazy(() => import("./v5/pages/Evidence"));
const Science = lazy(() => import("./v5/pages/Science"));
const ScientificPublications = lazy(() => import("./v5/pages/ScientificPublications"));
const PublicationDetail = lazy(() => import("./v5/pages/PublicationDetail"));
const CaseStudies = lazy(() => import("./v5/pages/CaseStudies"));
const About = lazy(() => import("./v5/pages/About"));
const Journal = lazy(() => import("./v5/pages/Journal"));
const JournalPost = lazy(() => import("./v5/pages/JournalPost"));
const AuthorProfile = lazy(() => import("./v5/pages/AuthorProfile"));
const VideoWatch = lazy(() => import("./v5/pages/VideoWatch"));
const Contact = lazy(() => import("./v5/pages/Contact"));
const Club = lazy(() => import("./v5/pages/Club"));
const Quiz = lazy(() => import("./v5/pages/Quiz"));
const CartPage = lazy(() => import("./v5/pages/CartPage"));
const Account = lazy(() => import("./v5/pages/Account"));
const Careers = lazy(() => import("./v5/pages/Careers"));
const Checkout = lazy(() => import("./v5/pages/Checkout"));
const OrderConfirmation = lazy(() => import("./v5/pages/OrderConfirmation"));
const PaymentSuccess = lazy(() => import("./v5/pages/PaymentSuccess"));
const PaymentFailure = lazy(() => import("./v5/pages/PaymentFailure"));
const OrderRedirect = lazy(() => import("./v5/pages/OrderRedirect"));
const PrivacyPolicy = lazy(() => import("./v5/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./v5/pages/TermsOfService"));
const NotFound = lazy(() => import("./v5/pages/NotFound"));
const AdminLogin = lazy(() => import("./v5/pages/admin/AdminLogin"));
const PublicationList = lazy(() => import("./v5/pages/admin/PublicationList"));
const PublicationEditor = lazy(() => import("./v5/pages/admin/PublicationEditor"));
const CheckoutSettings = lazy(() => import("./v5/pages/admin/CheckoutSettings"));
const OrderList = lazy(() => import("./v5/pages/admin/OrderList"));

function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
      <Route element={<Layout />}>
        {/* v5 is the primary site; v3 kept as a supporting variant at /home-v3 */}
        <Route path="/" element={<Home />} />
        <Route path="/home-v5" element={<Home />} />
        <Route path="/home-v3" element={<HomeV3 />} />
        <Route path="/products/biome-balance" element={<ProductBiomeBalance />} />
        {/* legacy paths from the live site keep resolving */}
        <Route path="/products" element={<Navigate to="/products/biome-balance" replace />} />
        <Route path="/products/:categorySlug" element={<Navigate to="/products/biome-balance" replace />} />
        <Route path="/shop" element={<Navigate to="/products/biome-balance" replace />} />
        <Route path="/science" element={<Science />} />
        <Route path="/scientific-publications" element={<ScientificPublications />} />
        <Route path="/scientific-publications/:slug" element={<PublicationDetail />} />
        <Route path="/publications" element={<Navigate to="/scientific-publications" replace />} />
        <Route path="/research" element={<Navigate to="/scientific-publications" replace />} />
        <Route path="/blogs" element={<Navigate to="/journal" replace />} />
        <Route path="/faq" element={<Navigate to="/#faq" replace />} />
        <Route path="/gut-scoring/interactive-quiz" element={<Navigate to="/quiz" replace />} />

        <Route path="/evidence" element={<Evidence />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/about" element={<About />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/journal/:slug" element={<JournalPost />} />
        <Route path="/authors/:slug" element={<AuthorProfile />} />
        <Route path="/videos/pooja-gowda-testimonial" element={<VideoWatch />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/t3b-club" element={<Club />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/account" element={<Account />} />
        <Route path="/careers" element={<Careers />} />

        {/* commerce */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderRedirect />} />
        <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmation />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/failure" element={<PaymentFailure />} />

        {/* legal */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />

        {/* private management portal */}
        <Route path="/t3b-manage-portal" element={<Navigate to="/t3b-manage-portal/publications" replace />} />
        <Route path="/t3b-manage-portal/login" element={<AdminLogin />} />
        <Route path="/t3b-manage-portal/publications" element={<PublicationList />} />
        <Route path="/t3b-manage-portal/publications/new" element={<PublicationEditor />} />
        <Route path="/t3b-manage-portal/publications/edit/:id" element={<PublicationEditor />} />
        <Route path="/t3b-manage-portal/checkout-settings" element={<CheckoutSettings />} />
        <Route path="/t3b-manage-portal/orders" element={<OrderList />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  );
}

export default App;
