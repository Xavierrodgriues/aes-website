import React, { useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import SettingsEditor from "./sections/SettingsEditor.jsx";
import HomeEditor from "./sections/HomeEditor.jsx";
import AboutEditor from "./sections/AboutEditor.jsx";
import InstitutionsEditor from "./sections/InstitutionsEditor.jsx";
import GalleryEditor from "./sections/GalleryEditor.jsx";
import VideoEditor from "./sections/VideoEditor.jsx";
import AlumniEditor from "./sections/AlumniEditor.jsx";
import ContactEditor from "./sections/ContactEditor.jsx";
import FooterEditor from "./sections/FooterEditor.jsx";
import DataEditor from "./sections/DataEditor.jsx";

const EDITORS = {
  settings: SettingsEditor,
  home: HomeEditor,
  about: AboutEditor,
  institutions: InstitutionsEditor,
  gallery: GalleryEditor,
  video: VideoEditor,
  alumni: AlumniEditor,
  contact: ContactEditor,
  footer: FooterEditor,
  data: DataEditor
};

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("settings");
  const Editor = EDITORS[activeSection] || SettingsEditor;

  return (
    <AdminLayout activeSection={activeSection} onSelectSection={setActiveSection}>
      <Editor />
    </AdminLayout>
  );
}
