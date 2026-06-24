import React from "react";
import { Link } from "../router/Router.jsx";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";
import Pathway from "../components/Pathway.jsx";

export default function Institution({ slug }) {
  const { content } = useContent();
  const inst = content.institutions.find((i) => i.id === slug);

  if (!inst) {
    return (
      <section className="section">
        <div className="wrap">
          <h1>Institution not found</h1>
          <p>We couldn't find that institution. It may have been renamed or removed.</p>
          <Link to="/" className="btn btn--outline">Back to home</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: inst.boxColor }}>
        <div className="wrap">
          <span className="eyebrow">{inst.stage} · Established {inst.established}</span>
          <h1>{inst.name}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Pathway activeStage={inst.stage} compact />
        </div>
      </section>

      <section className="section">
        <div className="wrap about-split">
          <ColorBox color={inst.boxColor} ratio="3 / 4" />
          <div>
            <h2>General Information</h2>
            <p>{inst.description}</p>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <h2>Staff Members</h2>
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
                {inst.staff.map((s) => (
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

      <section className="section">
        <div className="wrap">
          <h2>Circulars &amp; Notices</h2>
          {inst.notices.length === 0 ? (
            <p className="muted">No notices have been posted yet.</p>
          ) : (
            <ul className="notice-list">
              {inst.notices.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
