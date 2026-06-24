import React from "react";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";

export default function PhotoGallery() {
  const { content } = useContent();
  const { gallery } = content;

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: "#0E2A47" }}>
        <div className="wrap">
          <h1>{gallery.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="gallery-grid gallery-grid--wide">
            {gallery.albums.map((a) => (
              <div className="gallery-tile" key={a.id}>
                <ColorBox color={a.boxColor} ratio="3 / 2" />
                <p>{a.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
