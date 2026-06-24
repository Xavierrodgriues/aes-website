import React from "react";
import { useContent } from "../context/ContentContext.jsx";
import ColorBox from "../components/ColorBox.jsx";

export default function VideoGallery() {
  const { content } = useContent();
  const { videoGallery } = content;

  return (
    <>
      <section className="page-banner" style={{ backgroundColor: "#2C7A72" }}>
        <div className="wrap">
          <h1>{videoGallery.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="gallery-grid gallery-grid--wide">
            {videoGallery.videos.map((v) => (
              <div className="gallery-tile" key={v.id}>
                <ColorBox color={v.boxColor} ratio="16 / 9" label="▶" />
                <p>{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
