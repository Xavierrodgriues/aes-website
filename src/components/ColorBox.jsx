import React from "react";

// Stands in for every photo on the real site. Shows a flat color panel
// with a small label so the layout reads correctly without real images.
export default function ColorBox({
  color = "#0E2A47",
  label,
  ratio = "4 / 3",
  rounded = true,
  className = ""
}) {
  return (
    <div
      className={`color-box ${className}`}
      style={{
        backgroundColor: color,
        aspectRatio: ratio,
        borderRadius: rounded ? "var(--radius-md)" : 0
      }}
    >
      <span className="color-box__icon" aria-hidden="true">
        ▣
      </span>
      {label ? <span className="color-box__label">{label}</span> : null}
    </div>
  );
}
