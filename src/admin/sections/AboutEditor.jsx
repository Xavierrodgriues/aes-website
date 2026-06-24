import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField, TextAreaField, ColorField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function AboutEditor() {
  const { content, updateField } = useContent();
  const { about } = content;

  function updateHistoryParagraph(index, value) {
    const next = about.history.slice();
    next[index] = value;
    updateField(["about", "history"], next);
  }

  function addHistoryParagraph() {
    updateField(["about", "history"], [...about.history, "New paragraph..."]);
  }

  function removeHistoryParagraph(index) {
    const next = about.history.slice();
    next.splice(index, 1);
    updateField(["about", "history"], next);
  }

  return (
    <div className="admin-panel">
      <h2>About Page</h2>

      <div className="admin-panel__grid">
        <TextField label="Heading" value={about.heading} onChange={(v) => updateField(["about", "heading"], v)} />
        <ColorField label="Banner color" value={about.boxColor} onChange={(v) => updateField(["about", "boxColor"], v)} />
      </div>

      <TextAreaField label="Introduction" rows={4} value={about.intro} onChange={(v) => updateField(["about", "intro"], v)} />

      <h3>History paragraphs</h3>
      {about.history.map((para, i) => (
        <div className="repeater__item" key={i}>
          <div className="repeater__item-header">
            <span>Paragraph {i + 1}</span>
            <button type="button" className="danger" onClick={() => removeHistoryParagraph(i)}>
              Remove
            </button>
          </div>
          <textarea
            className="field__input"
            rows={4}
            value={para}
            onChange={(e) => updateHistoryParagraph(i, e.target.value)}
          />
        </div>
      ))}
      <button type="button" className="btn btn--outline btn--small" onClick={addHistoryParagraph}>
        + Add paragraph
      </button>

      <h3>Mission &amp; vision</h3>
      <TextAreaField label="Mission" rows={3} value={about.mission} onChange={(v) => updateField(["about", "mission"], v)} />
      <TextAreaField label="Vision" rows={3} value={about.vision} onChange={(v) => updateField(["about", "vision"], v)} />

      <h3>Trustee list</h3>
      <TextField label="Section heading" value={about.trusteesHeading} onChange={(v) => updateField(["about", "trusteesHeading"], v)} />
      <RepeaterEditor
        items={about.trustees}
        idPrefix="trustee"
        addLabel="Add trustee"
        fields={[
          { key: "name", label: "Name", type: "text" },
          { key: "position", label: "Position", type: "text" }
        ]}
        onChange={(next) => updateField(["about", "trustees"], next)}
      />

      <h3>Staff members</h3>
      <TextField label="Section heading" value={about.staffHeading} onChange={(v) => updateField(["about", "staffHeading"], v)} />
      <RepeaterEditor
        items={about.staff}
        idPrefix="staff"
        addLabel="Add staff member"
        fields={[
          { key: "name", label: "Name", type: "text" },
          { key: "designation", label: "Designation", type: "text" },
          { key: "doj", label: "Date of joining", type: "text" }
        ]}
        onChange={(next) => updateField(["about", "staff"], next)}
      />
    </div>
  );
}
