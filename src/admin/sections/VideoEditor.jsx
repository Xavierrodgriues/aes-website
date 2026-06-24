import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function VideoEditor() {
  const { content, updateField } = useContent();
  const { videoGallery } = content;

  return (
    <div className="admin-panel">
      <h2>Video Gallery Page</h2>
      <TextField label="Page heading" value={videoGallery.heading} onChange={(v) => updateField(["videoGallery", "heading"], v)} />

      <h3>Videos</h3>
      <RepeaterEditor
        items={videoGallery.videos}
        idPrefix="video"
        addLabel="Add video"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["videoGallery", "videos"], next)}
      />
    </div>
  );
}
