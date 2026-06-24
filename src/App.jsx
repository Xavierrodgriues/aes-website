import React from "react";
import { useRouter, matchPath } from "./router/Router.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import { useContent } from "./context/ContentContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import PhotoGallery from "./pages/PhotoGallery.jsx";
import VideoGallery from "./pages/VideoGallery.jsx";
import Alumni from "./pages/Alumni.jsx";
import Contact from "./pages/Contact.jsx";
import Institution from "./pages/Institution.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import { Link } from "./router/Router.jsx";

function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn--outline">Back to home</Link>
      </div>
    </section>
  );
}

function LoadingScreen() {
  return (
    <div className="full-screen-message">
      <span className="eyebrow">Anjar Education Society</span>
      <p>Loading the site…</p>
    </div>
  );
}

export default function App() {
  const { path } = useRouter();
  const { isAdmin } = useAuth();
  const { content, loadStatus } = useContent();

  if (!content) {
    return <LoadingScreen />;
  }

  const offlineBanner =
    loadStatus === "offline" ? (
      <div className="offline-banner">
        Couldn't reach the content database — showing local sample content. Edits won't be
        saved until the connection is back.
      </div>
    ) : null;

  if (path === "/admin/login") {
    return (
      <>
        {offlineBanner}
        <AdminLogin />
      </>
    );
  }

  if (path === "/admin" || path.startsWith("/admin/")) {
    if (!isAdmin) return <AdminLogin />;
    return (
      <>
        {offlineBanner}
        <AdminDashboard />
      </>
    );
  }

  let page = null;
  if (path === "/") {
    page = <Home />;
  } else if (path === "/about") {
    page = <About />;
  } else if (path === "/gallery") {
    page = <PhotoGallery />;
  } else if (path === "/video-gallery") {
    page = <VideoGallery />;
  } else if (path === "/alumni") {
    page = <Alumni />;
  } else if (path === "/contact") {
    page = <Contact />;
  } else {
    const instMatch = matchPath("/institution/:slug", path);
    if (instMatch) {
      page = <Institution slug={instMatch.slug} />;
    } else {
      page = <NotFound />;
    }
  }

  return (
    <div className="app-shell">
      {offlineBanner}
      <Header />
      <main>{page}</main>
      <Footer />
    </div>
  );
}
