import React from "react";

export function TextField({ label, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        type="text"
        className="field__input"
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function TextAreaField({ label, value, onChange, rows = 4, placeholder }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <textarea
        className="field__input"
        rows={rows}
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function ColorField({ label, value, onChange }) {
  return (
    <label className="field field--color">
      <span className="field__label">{label}</span>
      <div className="field__color-row">
        <input
          type="color"
          value={value || "#0E2A47"}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          type="text"
          className="field__input"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </label>
  );
}

export function SelectField({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <select
        className="field__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
