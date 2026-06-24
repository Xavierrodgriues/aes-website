import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField } from "../components/Field.jsx";

export default function FooterEditor() {
  const { content, updateField } = useContent();
  const { footer } = content;

  return (
    <div className="admin-panel">
      <h2>Footer</h2>
      <p className="muted">
        The footer also reuses the address, phone, email and useful links you set on the
        Site Settings and Home Page tabs.
      </p>
      <div className="admin-panel__grid">
        <TextField
          label="Useful links heading"
          value={footer.usefulLinksHeading}
          onChange={(v) => updateField(["footer", "usefulLinksHeading"], v)}
        />
        <TextField
          label="Get in touch heading"
          value={footer.getInTouchHeading}
          onChange={(v) => updateField(["footer", "getInTouchHeading"], v)}
        />
      </div>
      <TextField label="Copyright line" value={footer.copyright} onChange={(v) => updateField(["footer", "copyright"], v)} />
    </div>
  );
}
