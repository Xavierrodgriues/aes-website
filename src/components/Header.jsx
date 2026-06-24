import React, { useState } from "react";
import { Link, useRouter } from "../router/Router.jsx";
import { useContent } from "../context/ContentContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
  const { content } = useContent();
  const { isAdmin } = useAuth();
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar__inner">
          <div className="topbar__contact">
            <span>{content.site.phone}</span>
            <span className="dot">•</span>
            <span>{content.site.email}</span>
          </div>
          <div className="topbar__right">
            <div className="topbar__social">
              <a href={content.site.facebook} aria-label="Facebook">FB</a>
              <a href={content.site.instagram} aria-label="Instagram">IG</a>
              <a href={content.site.youtube} aria-label="YouTube">YT</a>
            </div>
            {isAdmin ? (
              <Link to="/admin" className="topbar__admin-link">
                Admin Panel
              </Link>
            ) : (
              <Link to="/admin/login" className="topbar__admin-link">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="wrap navbar__inner">
          <Link to="/" className="brand">
            <span
              className="brand__mark"
              style={{ backgroundColor: content.site.boxColor }}
            >
              {content.site.shortName}
            </span>
            <span className="brand__text">
              <strong>{content.site.name}</strong>
              <small>{content.site.tagline}</small>
            </span>
          </Link>

          <button
            className="navbar__toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <nav className={`navbar__nav ${menuOpen ? "is-open" : ""}`}>
            {content.nav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={path === item.path ? "is-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
