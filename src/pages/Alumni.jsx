import React from "react";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";

export default function Alumni() {
  const { content } = useContent();
  const { alumni } = content;

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: "#7A4E9E" }}>
        <div className="wrap">
          <h1>{alumni.heading}</h1>
          <a className="btn btn--gold" href="#register">
            {alumni.registerCta}
          </a>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="people-grid">
            {alumni.members.map((m) => (
              <div className="people-card" key={m.id}>
                <ColorBox color={m.boxColor} ratio="3 / 4" />
                <h4>{m.name}</h4>
                <span>{m.school}</span>
                <span>Batch of {m.year}</span>
                <span className="muted">{m.profession}</span>
              </div>
            ))}
          </div>
          {alumni.members.length === 0 && (
            <p className="muted">No alumni profiles have been added yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
