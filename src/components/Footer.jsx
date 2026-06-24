import React from "react";
import { Link } from "../router/Router.jsx";
import { useContent } from "../context/ContentContext.jsx";

export default function Footer() {
  const { content } = useContent();
  const { site, footer, home } = content;

  return (
    <footer className="site-footer">
      <div className="wrap footer__grid">
        <div className="footer__col">
          <span className="brand__mark" style={{ backgroundColor: site.boxColor }}>
            {site.shortName}
          </span>
          <p className="footer__about">{site.name} — {site.tagline}.</p>
        </div>

        <div className="footer__col">
          <h4>{footer.usefulLinksHeading}</h4>
          <ul className="footer__list">
            {home.usefulLinks.map((link) => (
              <li key={link.id}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>{footer.getInTouchHeading}</h4>
          <ul className="footer__list">
            <li>{site.address}</li>
            <li>{site.phone}</li>
            <li>{site.email}</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul className="footer__list">
            {content.nav.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom wrap">
        <span>{footer.copyright}</span>
        <Link to="/admin/login" className="footer__admin-link">
          Admin
        </Link>
      </div>
    </footer>
  );
}
