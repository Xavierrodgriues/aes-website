import React, { useState } from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField, TextAreaField, ColorField, SelectField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";
import { makeId } from "../../utils/updateHelpers.js";

const STAGES = ["Pre Primary", "Primary", "Secondary", "Higher Secondary", "College"];

export default function InstitutionsEditor() {
  const { content, updateField } = useContent();
  const { institutions } = content;
  const [selectedId, setSelectedId] = useState(institutions[0]?.id || "");

  const index = institutions.findIndex((i) => i.id === selectedId);
  const inst = institutions[index];

  function updateInstField(key, value) {
    const next = institutions.slice();
    next[index] = { ...next[index], [key]: value };
    updateField(["institutions"], next);
  }

  function updateNotice(i, value) {
    const notices = inst.notices.slice();
    notices[i] = value;
    updateInstField("notices", notices);
  }

  function addNotice() {
    updateInstField("notices", [...inst.notices, "New notice..."]);
  }

  function removeNotice(i) {
    const notices = inst.notices.slice();
    notices.splice(i, 1);
    updateInstField("notices", notices);
  }

  function addInstitution() {
    const id = makeId("school");
    const blank = {
      id,
      stage: "Pre Primary",
      name: "New Institution",
      established: "—",
      description: "Add a short description of this institution.",
      boxColor: "#0E2A47",
      staff: [],
      notices: []
    };
    updateField(["institutions"], [...institutions, blank]);
    setSelectedId(id);
  }

  function removeInstitution() {
    if (!window.confirm(`Remove "${inst.name}"? This cannot be undone.`)) return;
    const next = institutions.slice();
    next.splice(index, 1);
    updateField(["institutions"], next);
    setSelectedId(next[0]?.id || "");
  }

  return (
    <div className="admin-panel">
      <h2>Institutions</h2>
      <p className="muted">
        Each school and college on the site has its own page. Pick one below to edit it, or add a new one.
      </p>

      <div className="admin-panel__institution-picker">
        <label className="field">
          <span className="field__label">Editing</span>
          <select
            className="field__input"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {institutions.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn--outline btn--small" onClick={addInstitution}>
          + Add institution
        </button>
      </div>

      {inst ? (
        <>
          <div className="admin-panel__grid">
            <TextField label="Name" value={inst.name} onChange={(v) => updateInstField("name", v)} />
            <SelectField label="Stage" value={inst.stage} onChange={(v) => updateInstField("stage", v)} options={STAGES} />
            <TextField label="Established" value={inst.established} onChange={(v) => updateInstField("established", v)} />
            <ColorField label="Banner color" value={inst.boxColor} onChange={(v) => updateInstField("boxColor", v)} />
          </div>

          <TextAreaField
            label="Description"
            rows={4}
            value={inst.description}
            onChange={(v) => updateInstField("description", v)}
          />

          <h3>Staff members</h3>
          <RepeaterEditor
            items={inst.staff}
            idPrefix="ist-staff"
            addLabel="Add staff member"
            fields={[
              { key: "name", label: "Name", type: "text" },
              { key: "designation", label: "Designation", type: "text" },
              { key: "doj", label: "Date of joining", type: "text" }
            ]}
            onChange={(next) => updateInstField("staff", next)}
          />

          <h3>Circulars &amp; notices</h3>
          {inst.notices.map((n, i) => (
            <div className="repeater__item" key={i}>
              <div className="repeater__item-header">
                <span>Notice {i + 1}</span>
                <button type="button" className="danger" onClick={() => removeNotice(i)}>
                  Remove
                </button>
              </div>
              <input
                className="field__input"
                value={n}
                onChange={(e) => updateNotice(i, e.target.value)}
              />
            </div>
          ))}
          <button type="button" className="btn btn--outline btn--small" onClick={addNotice}>
            + Add notice
          </button>

          <div className="admin-panel__danger-zone">
            <button type="button" className="danger" onClick={removeInstitution}>
              Remove this institution
            </button>
          </div>
        </>
      ) : (
        <p className="muted">No institutions yet. Add one above.</p>
      )}
    </div>
  );
}
