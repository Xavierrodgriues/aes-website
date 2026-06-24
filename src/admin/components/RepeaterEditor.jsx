import React from "react";
import { TextField, TextAreaField, ColorField } from "./Field.jsx";
import { makeId } from "../../utils/updateHelpers.js";

// fields: [{ key, label, type: "text" | "textarea" | "color" }]
export default function RepeaterEditor({ items, fields, onChange, idPrefix = "item", addLabel = "Add item" }) {
  function updateItem(index, key, value) {
    const next = items.slice();
    next[index] = { ...next[index], [key]: value };
    onChange(next);
  }

  function removeItem(index) {
    const next = items.slice();
    next.splice(index, 1);
    onChange(next);
  }

  function addItem() {
    const blank = { id: makeId(idPrefix) };
    fields.forEach((f) => {
      blank[f.key] = f.type === "color" ? "#0E2A47" : "";
    });
    onChange([...(items || []), blank]);
  }

  function moveItem(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = items.slice();
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  }

  return (
    <div className="repeater">
      {(items || []).map((item, index) => (
        <div className="repeater__item" key={item.id || index}>
          <div className="repeater__item-header">
            <span>#{index + 1}</span>
            <div className="repeater__item-actions">
              <button type="button" onClick={() => moveItem(index, -1)} title="Move up">↑</button>
              <button type="button" onClick={() => moveItem(index, 1)} title="Move down">↓</button>
              <button type="button" className="danger" onClick={() => removeItem(index)} title="Remove">
                Remove
              </button>
            </div>
          </div>

          <div className="repeater__item-fields">
            {fields.map((f) => {
              if (f.type === "textarea") {
                return (
                  <TextAreaField
                    key={f.key}
                    label={f.label}
                    value={item[f.key]}
                    onChange={(v) => updateItem(index, f.key, v)}
                  />
                );
              }
              if (f.type === "color") {
                return (
                  <ColorField
                    key={f.key}
                    label={f.label}
                    value={item[f.key]}
                    onChange={(v) => updateItem(index, f.key, v)}
                  />
                );
              }
              return (
                <TextField
                  key={f.key}
                  label={f.label}
                  value={item[f.key]}
                  onChange={(v) => updateItem(index, f.key, v)}
                />
              );
            })}
          </div>
        </div>
      ))}

      <button type="button" className="btn btn--outline btn--small" onClick={addItem}>
        + {addLabel}
      </button>
    </div>
  );
}
