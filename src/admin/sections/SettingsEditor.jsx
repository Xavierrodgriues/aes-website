import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField, ColorField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function SettingsEditor() {
  const { content, updateField } = useContent();
  const { site, nav } = content;

  return (
    <div className="admin-panel">
      <h2>Site Settings</h2>
      <p className="muted">
        These values appear in the header, footer and browser tab on every page.
      </p>

      <div className="admin-panel__grid">
        <TextField label="Site name" value={site.name} onChange={(v) => updateField(["site", "name"], v)} />
        <TextField label="Short name / logo text" value={site.shortName} onChange={(v) => updateField(["site", "shortName"], v)} />
        <TextField label="Tagline" value={site.tagline} onChange={(v) => updateField(["site", "tagline"], v)} />
        <TextField label="Phone" value={site.phone} onChange={(v) => updateField(["site", "phone"], v)} />
        <TextField label="Email" value={site.email} onChange={(v) => updateField(["site", "email"], v)} />
        <TextField label="Address" value={site.address} onChange={(v) => updateField(["site", "address"], v)} />
        <TextField label="Facebook URL" value={site.facebook} onChange={(v) => updateField(["site", "facebook"], v)} />
        <TextField label="Instagram URL" value={site.instagram} onChange={(v) => updateField(["site", "instagram"], v)} />
        <TextField label="YouTube URL" value={site.youtube} onChange={(v) => updateField(["site", "youtube"], v)} />
        <ColorField label="Logo background color" value={site.boxColor} onChange={(v) => updateField(["site", "boxColor"], v)} />
      </div>

      <h3>Main navigation</h3>
      <p className="muted">Edit the labels shown in the top menu. Paths control which page each link opens.</p>
      <RepeaterEditor
        items={nav}
        idPrefix="nav"
        addLabel="Add menu item"
        fields={[
          { key: "label", label: "Label", type: "text" },
          { key: "path", label: "Path (e.g. /about)", type: "text" }
        ]}
        onChange={(next) => updateField(["nav"], next)}
      />
    </div>
  );
}
