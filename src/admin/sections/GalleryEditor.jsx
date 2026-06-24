import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function GalleryEditor() {
  const { content, updateField } = useContent();
  const { gallery } = content;

  return (
    <div className="admin-panel">
      <h2>Photo Gallery Page</h2>
      <TextField label="Page heading" value={gallery.heading} onChange={(v) => updateField(["gallery", "heading"], v)} />

      <h3>Albums</h3>
      <RepeaterEditor
        items={gallery.albums}
        idPrefix="album"
        addLabel="Add album"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["gallery", "albums"], next)}
      />
    </div>
  );
}
