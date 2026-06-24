import React from "react";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";

export default function Contact() {
  const { content } = useContent();
  const { contact } = content;

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: "#0E2A47" }}>
        <div className="wrap">
          <h1>{contact.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-split">
          <div>
            <span className="eyebrow">{contact.welcomeHeading}</span>
            <h2>{content.site.name}</h2>
            <p>{contact.address}</p>
            <p>{contact.email}</p>
            <p>{contact.phone}</p>
          </div>
          <ColorBox color="#D8D2C2" ratio="4 / 3" label="Map placeholder" />
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <h2>{contact.extensionsHeading}</h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>School / College</th>
                  <th>Phone / Extension</th>
                </tr>
              </thead>
              <tbody>
                {contact.extensions.map((x) => (
                  <tr key={x.id}>
                    <td>{x.name}</td>
                    <td>{x.value}</td>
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
