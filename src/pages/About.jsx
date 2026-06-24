import React from "react";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";

export default function About() {
  const { content } = useContent();
  const { about } = content;

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: about.boxColor }}>
        <div className="wrap">
          <h1>{about.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-split">
          <div>
            <p className="lead">{about.intro}</p>
            {about.history.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <ColorBox color={about.boxColor} ratio="3 / 4" label="Campus" />
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap mission-grid">
          <div className="mission-card">
            <span className="eyebrow">Mission</span>
            <p>{about.mission}</p>
          </div>
          <div className="mission-card">
            <span className="eyebrow">Vision</span>
            <p>{about.vision}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>{about.trusteesHeading}</h2>
          <div className="people-grid">
            {about.trustees.map((t) => (
              <div className="people-card" key={t.id}>
                <ColorBox color="#0E2A47" ratio="1 / 1" rounded={true} />
                <h4>{t.name}</h4>
                <span>{t.position}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <h2>{about.staffHeading}</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Date of Joining</th>
                </tr>
              </thead>
              <tbody>
                {about.staff.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.designation}</td>
                    <td>{s.doj}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
