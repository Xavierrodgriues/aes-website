import React, { useEffect, useState } from "react";
import { Link } from "../router/Router.jsx";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";
import Pathway from "../components/Pathway.jsx";

export default function Home() {
  const { content } = useContent();
  const { home, institutions } = content;
  const [activeStage, setActiveStage] = useState("Pre Primary");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIndex((i) => (i + 1) % home.hero.length);
    }, 5000);
    return () => clearInterval(t);
  }, [home.hero.length]);

  const stages = ["Pre Primary", "Primary", "Secondary", "Higher Secondary", "College"];
  const filtered = institutions.filter((inst) => inst.stage === activeStage);
  const slide = home.hero[slideIndex] || home.hero[0];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div
          className="hero__panel"
          style={{ backgroundColor: slide.boxColor }}
        >
          <div className="wrap hero__content">
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            <a className="btn btn--gold" href="#about">
              {slide.cta}
            </a>
          </div>
        </div>
        <div className="hero__dots">
          {home.hero.map((s, i) => (
            <button
              key={s.id}
              className={i === slideIndex ? "is-active" : ""}
              onClick={() => setSlideIndex(i)}
              aria-label={`Show slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="wrap about-split">
          <ColorBox color={content.about.boxColor} label="Campus" ratio="3 / 4" />
          <div>
            <span className="eyebrow">Since 1972</span>
            <h2>{home.aboutHeading}</h2>
            <p>{home.aboutText}</p>
            <Link to="/about" className="btn btn--outline">
              {home.aboutLinkText}
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section section--cream">
        <div className="wrap">
          <span className="eyebrow">{home.newsSubheading}</span>
          <h2>{home.newsHeading}</h2>
          <div className="card-grid">
            {home.news.map((item) => (
              <div className="news-card" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.date}</p>
              </div>
            ))}
          </div>

          <div className="quicklink-grid">
            {home.quickLinks.map((q) => (
              <div className="quicklink-card" key={q.id}>
                <ColorBox color={q.boxColor} ratio="16 / 9" label={q.title} />
                <h4>{q.title}</h4>
                <p>{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTITUTIONS / PATHWAY */}
      <section className="section">
        <div className="wrap">
          <span className="eyebrow">K.G. to College</span>
          <h2>{home.institutionsHeading}</h2>

          <Pathway activeStage={activeStage} />

          <div className="stage-tabs">
            {stages.map((s) => (
              <button
                key={s}
                className={s === activeStage ? "is-active" : ""}
                onClick={() => setActiveStage(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="institution-grid">
            {filtered.map((inst) => (
              <Link
                key={inst.id}
                to={`/institution/${inst.id}`}
                className="institution-card"
              >
                <ColorBox color={inst.boxColor} ratio="16 / 10" />
                <h4>{inst.name}</h4>
                <span className="institution-card__cta">View details →</span>
              </Link>
            ))}
          </div>

          <div className="explore-grid">
            {home.exploreCards.map((card) => (
              <div className="explore-card" key={card.id}>
                <ColorBox color={card.boxColor} ratio="4 / 3" />
                <h4>{card.title}</h4>
                <span className="explore-card__cta">Explore</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY PREVIEW */}
      <section className="section section--cream">
        <div className="wrap">
          <h2>{home.galleryHeading}</h2>
          <div className="gallery-grid">
            {home.galleryPreview.map((g) => (
              <div className="gallery-tile" key={g.id}>
                <ColorBox color={g.boxColor} ratio="3 / 2" />
                <p>{g.title}</p>
              </div>
            ))}
          </div>
          <Link to="/gallery" className="btn btn--outline">
            View more
          </Link>
        </div>
      </section>

      {/* VIDEO GALLERY PREVIEW */}
      <section className="section">
        <div className="wrap">
          <h2>{home.videoHeading}</h2>
          <div className="gallery-grid">
            {home.videoPreview.map((v) => (
              <div className="gallery-tile" key={v.id}>
                <ColorBox color={v.boxColor} ratio="16 / 9" label="▶" />
                <p>{v.title}</p>
              </div>
            ))}
          </div>
          <Link to="/video-gallery" className="btn btn--outline">
            View more
          </Link>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section section--navy">
        <div className="wrap">
          <h2>{home.facilitiesHeading}</h2>
          <div className="facility-grid">
            {home.facilities.map((f) => (
              <div className="facility-card" key={f.id}>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPUS LOCATION */}
      <section className="section">
        <div className="wrap">
          <h2>Campus Location</h2>
          <ColorBox color="#D8D2C2" ratio="16 / 6" label="Map placeholder" />
        </div>
      </section>
    </>
  );
}
