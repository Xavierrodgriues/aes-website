import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function AlumniEditor() {
  const { content, updateField } = useContent();
  const { alumni } = content;

  return (
    <div className="admin-panel">
      <h2>Alumni Page</h2>
      <div className="admin-panel__grid">
        <TextField label="Page heading" value={alumni.heading} onChange={(v) => updateField(["alumni", "heading"], v)} />
        <TextField label="Register button text" value={alumni.registerCta} onChange={(v) => updateField(["alumni", "registerCta"], v)} />
      </div>

      <h3>Alumni profiles</h3>
      <RepeaterEditor
        items={alumni.members}
        idPrefix="alum"
        addLabel="Add alumni profile"
        fields={[
          { key: "name", label: "Name", type: "text" },
          { key: "school", label: "School / college attended", type: "text" },
          { key: "year", label: "Passing year", type: "text" },
          { key: "profession", label: "Profession", type: "text" },
          { key: "boxColor", label: "Photo box color", type: "color" }
        ]}
        onChange={(next) => updateField(["alumni", "members"], next)}
      />
    </div>
  );
}
