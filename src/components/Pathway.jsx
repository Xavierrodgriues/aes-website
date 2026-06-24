import React from "react";

const STAGES = ["Pre Primary", "Primary", "Secondary", "Higher Secondary", "College"];

// The one bespoke visual signature of this design: a stepped pathway that
// represents the Society's real K.G.-to-College continuum. Reused on the
// homepage institutions section and, in compact form, on institution pages.
export default function Pathway({ activeStage, compact = false }) {
  return (
    <div className={`pathway ${compact ? "pathway--compact" : ""}`}>
      {STAGES.map((stage, i) => {
        const isActive = stage === activeStage;
        return (
          <div className="pathway__step" key={stage}>
            <div className={`pathway__node ${isActive ? "is-active" : ""}`}>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="pathway__label">{stage}</div>
            {i < STAGES.length - 1 ? <div className="pathway__line" /> : null}
          </div>
        );
      })}
    </div>
  );
}

export { STAGES };
