import React from "react";
import { useContent } from "../../context/ContentContext.jsx";
import { TextField, TextAreaField } from "../components/Field.jsx";
import RepeaterEditor from "../components/RepeaterEditor.jsx";

export default function HomeEditor() {
  const { content, updateField } = useContent();
  const { home } = content;

  return (
    <div className="admin-panel">
      <h2>Home Page</h2>

      <h3>Hero slides</h3>
      <p className="muted">These rotate automatically on the homepage banner.</p>
      <RepeaterEditor
        items={home.hero}
        idPrefix="slide"
        addLabel="Add slide"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "subtitle", label: "Subtitle", type: "text" },
          { key: "cta", label: "Button text", type: "text" },
          { key: "boxColor", label: "Background color", type: "color" }
        ]}
        onChange={(next) => updateField(["home", "hero"], next)}
      />

      <h3>About section</h3>
      <div className="admin-panel__grid">
        <TextField label="Heading" value={home.aboutHeading} onChange={(v) => updateField(["home", "aboutHeading"], v)} />
        <TextField label="Link text" value={home.aboutLinkText} onChange={(v) => updateField(["home", "aboutLinkText"], v)} />
      </div>
      <TextAreaField
        label="About text"
        rows={5}
        value={home.aboutText}
        onChange={(v) => updateField(["home", "aboutText"], v)}
      />

      <h3>News &amp; events</h3>
      <div className="admin-panel__grid">
        <TextField label="Section heading" value={home.newsHeading} onChange={(v) => updateField(["home", "newsHeading"], v)} />
        <TextField label="Section sub-heading" value={home.newsSubheading} onChange={(v) => updateField(["home", "newsSubheading"], v)} />
      </div>
      <RepeaterEditor
        items={home.news}
        idPrefix="news"
        addLabel="Add news item"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "date", label: "Date / date range", type: "text" }
        ]}
        onChange={(next) => updateField(["home", "news"], next)}
      />

      <h3>Quick link cards</h3>
      <RepeaterEditor
        items={home.quickLinks}
        idPrefix="quick"
        addLabel="Add quick link"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "desc", label: "Description", type: "textarea" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["home", "quickLinks"], next)}
      />

      <h3>Institutions section</h3>
      <TextField
        label="Section heading"
        value={home.institutionsHeading}
        onChange={(v) => updateField(["home", "institutionsHeading"], v)}
      />
      <p className="muted">
        The list of institutions themselves is managed on the <strong>Institutions</strong> tab.
      </p>

      <h3>Explore cards</h3>
      <RepeaterEditor
        items={home.exploreCards}
        idPrefix="explore"
        addLabel="Add explore card"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["home", "exploreCards"], next)}
      />

      <h3>Photo gallery preview</h3>
      <TextField label="Section heading" value={home.galleryHeading} onChange={(v) => updateField(["home", "galleryHeading"], v)} />
      <RepeaterEditor
        items={home.galleryPreview}
        idPrefix="gpreview"
        addLabel="Add photo"
        fields={[
          { key: "title", label: "Caption", type: "text" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["home", "galleryPreview"], next)}
      />

      <h3>Video gallery preview</h3>
      <TextField label="Section heading" value={home.videoHeading} onChange={(v) => updateField(["home", "videoHeading"], v)} />
      <RepeaterEditor
        items={home.videoPreview}
        idPrefix="vpreview"
        addLabel="Add video"
        fields={[
          { key: "title", label: "Caption", type: "text" },
          { key: "boxColor", label: "Box color", type: "color" }
        ]}
        onChange={(next) => updateField(["home", "videoPreview"], next)}
      />

      <h3>Campus &amp; facilities</h3>
      <TextField label="Section heading" value={home.facilitiesHeading} onChange={(v) => updateField(["home", "facilitiesHeading"], v)} />
      <RepeaterEditor
        items={home.facilities}
        idPrefix="facility"
        addLabel="Add facility"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "desc", label: "Description", type: "textarea" }
        ]}
        onChange={(next) => updateField(["home", "facilities"], next)}
      />

      <h3>Useful links</h3>
      <TextField label="Section heading" value={home.usefulLinksHeading} onChange={(v) => updateField(["home", "usefulLinksHeading"], v)} />
      <RepeaterEditor
        items={home.usefulLinks}
        idPrefix="link"
        addLabel="Add link"
        fields={[
          { key: "title", label: "Title", type: "text" },
          { key: "url", label: "URL", type: "text" }
        ]}
        onChange={(next) => updateField(["home", "usefulLinks"], next)}
      />
    </div>
  );
}
