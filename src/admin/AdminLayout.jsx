import React, { useState } from "react";
import { Link, useRouter } from "../router/Router.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useContent } from "../context/ContentContext.jsx";

const SECTIONS = [
  { key: "settings", label: "Site Settings" },
  { key: "home", label: "Home Page" },
  { key: "about", label: "About Page" },
  { key: "institutions", label: "Institutions" },
  { key: "gallery", label: "Photo Gallery" },
  { key: "video", label: "Video Gallery" },
  { key: "alumni", label: "Alumni" },
  { key: "contact", label: "Contact Page" },
  { key: "footer", label: "Footer" },
  { key: "data", label: "Backup & Reset" }
];

function formatTime(date) {
  if (!date) return null;
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function SaveBar() {
  const { saveStatus, saveError, lastSavedAt, saveNow } = useContent();
  const [justClicked, setJustClicked] = useState(false);

  async function handleSaveClick() {
    setJustClicked(true);
    await saveNow();
    window.setTimeout(() => setJustClicked(false), 1800);
  }

  let statusText = "Not saved yet";
  let dotClass = "";
  if (saveStatus === "saving") {
    statusText = "Saving…";
    dotClass = "is-pulsing";
  } else if (saveStatus === "saved" && lastSavedAt) {
    statusText = `Saved to the live site · last saved ${formatTime(lastSavedAt)}`;
  } else if (saveStatus === "error") {
    statusText = saveError || "Save failed.";
    dotClass = "is-error";
  }

  return (
    <div className="admin-savebar">
      <span className="admin-savebar__status">
        <span className={`admin-savebar__dot ${dotClass}`} aria-hidden="true" />
        {statusText}
      </span>
      <button
        type="button"
        className="btn btn--gold btn--small"
        onClick={handleSaveClick}
        disabled={saveStatus === "saving"}
      >
        {saveStatus === "saving" ? "Saving…" : justClicked && saveStatus === "saved" ? "Saved ✓" : "Save now"}
      </button>
    </div>
  );
}

export default function AdminLayout({ activeSection, onSelectSection, children }) {
  const { logout } = useAuth();
  const { navigate } = useRouter();

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">AES Admin</div>
        <nav className="admin-sidebar__nav">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              className={activeSection === s.key ? "is-active" : ""}
              onClick={() => onSelectSection(s.key)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar__footer">
          <Link to="/" className="admin-sidebar__view-site">
            View site ↗
          </Link>
          <button className="admin-sidebar__logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <SaveBar />
        {children}
      </main>
    </div>
  );
}

export { SECTIONS };
