import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function ContactEditor() {
  const { content, updateField } = useContent();
  const { contact } = content;

  return (
    <div className="admin-panel">
      <h2>Contact Page</h2>

      <div className="admin-panel__grid">
        <TextField label="Page heading" value={contact.heading} onChange={(v) => updateField(["contact", "heading"], v)} />
        <TextField label="Welcome heading" value={contact.welcomeHeading} onChange={(v) => updateField(["contact", "welcomeHeading"], v)} />
        <TextField label="Address" value={contact.address} onChange={(v) => updateField(["contact", "address"], v)} />
        <TextField label="Email" value={contact.email} onChange={(v) => updateField(["contact", "email"], v)} />
        <TextField label="Phone" value={contact.phone} onChange={(v) => updateField(["contact", "phone"], v)} />
      </div>

      <h3>Phone extensions</h3>
      <TextField
        label="Section heading"
        value={contact.extensionsHeading}
        onChange={(v) => updateField(["contact", "extensionsHeading"], v)}
      />
      <RepeaterEditor
        items={contact.extensions}
        idPrefix="ext"
        addLabel="Add extension"
        fields={[
          { key: "name", label: "School / college", type: "text" },
          { key: "value", label: "Phone / extension", type: "text" }
        ]}
        onChange={(next) => updateField(["contact", "extensions"], next)}
      />
    </div>
  );
}
