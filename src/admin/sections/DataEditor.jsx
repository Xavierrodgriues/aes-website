import React, { useRef, useState } from "react";
import { useContent } from "../../context/ContentContext.jsx";

export default function DataEditor() {
  const { exportJson, importJson, resetAll } = useContent();
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState("");

  function handleExport() {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aes-site-content-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const ok = await importJson(reader.result);
        setMessage(
          ok
            ? "Content imported and saved to the live site."
            : "Content was imported here, but saving to the server failed — check your connection and try Save now."
        );
      } catch (err) {
        setMessage("That file could not be read as valid content JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  async function handleReset() {
    if (!window.confirm("This will erase every edit and restore the original starting content. Continue?")) {
      return;
    }
    const ok = await resetAll();
    setMessage(
      ok
        ? "All content has been reset to the defaults and saved to the live site."
        : "Content was reset here, but saving to the server failed — check your connection and try Save now."
    );
  }

  return (
    <div className="admin-panel">
      <h2>Backup &amp; Reset</h2>
      <p className="muted">
        Content lives in the shared Supabase database, so these tools back up or replace
        what every visitor sees — not just what's in this browser.
      </p>

      {message ? <p className="admin-panel__message">{message}</p> : null}

      <div className="admin-panel__data-actions">
        <div>
          <h3>Export content</h3>
          <p className="muted">Download everything currently on the site as a JSON file.</p>
          <button type="button" className="btn btn--outline" onClick={handleExport}>
            Download backup
          </button>
        </div>

        <div>
          <h3>Import content</h3>
          <p className="muted">Load a previously exported JSON file. This replaces the current content.</p>
          <button type="button" className="btn btn--outline" onClick={handleImportClick}>
            Choose file…
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </div>

        <div>
          <h3>Reset to defaults</h3>
          <p className="muted">Discard every change and restore the original sample content.</p>
          <button type="button" className="danger" onClick={handleReset}>
            Reset everything
          </button>
        </div>
      </div>
    </div>
  );
}
