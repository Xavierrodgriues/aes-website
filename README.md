# AES Website (Editable Clone)

A multi-page React recreation of the Anjar Education Society website
(`aes.edu.in`) — same navigation, same page structure, same sections —
rebuilt as an editable site. Every photo on the original is replaced with
a plain color box placeholder, and every piece of text/data on every page
can be changed from a built-in Admin Panel, no code required.

Content lives in a **shared Supabase database**, not in browser storage.
When the admin saves a change, every visitor who loads the site — on any
device, anywhere — sees it. There is no per-browser or per-device split.

## What's included

- **Public site** with the same pages and structure as the original:
  Home, About Us, Photo Gallery, Video Gallery, Alumni, Contact Us, and a
  detail page for each of the 11 schools/colleges (Pre‑Primary through
  College).
- **Admin Panel** at `/admin` (login at `/admin/login`) where an
  administrator can edit:
  - Site settings (name, logo, contact info, social links, main menu)
  - The entire Home page (hero slides, about blurb, news, quick links,
    facilities, useful links, gallery/video previews)
  - The About page (history, mission, vision, trustees, staff)
  - Every institution's page (description, staff table, notices) — and
    add or remove institutions entirely
  - Photo Gallery, Video Gallery, Alumni and Contact pages
  - The footer
  - Backup: export all content to a JSON file, re-import it later, or
    reset everything back to the starting sample content
- **Admin login**: username `admin`, password `admin` (checked server-side
  by a Supabase Edge Function — not hardcoded in the browser bundle).
- Built with plain React (no UI framework, no React Router — a small
  built-in router keeps the dependency list minimal) and
  [`@supabase/supabase-js`](https://supabase.com/docs/reference/javascript).

## How content storage works

```
Browser (public visitor)             Browser (admin)
        │                                    │
        │  SELECT (public, read-only)        │  1. POST admin-login {username,password}
        ▼                                    ▼     → returns an admin token
┌───────────────────────────┐        ┌─────────────────────────────┐
│ Supabase table             │◄───────│ Edge Function: save-content │
│ aes_site_content (jsonb)   │  write │ checks the token, then      │
│ Row Level Security:        │  via   │ writes using the service-   │
│ SELECT allowed for everyone│ service │ role key (server-side only) │
│ INSERT/UPDATE: nobody      │  role  │                             │
└───────────────────────────┘  key    └─────────────────────────────┘
```

- **Reads** happen directly from the browser using Supabase's public
  ("anon"/"publishable") key, which is safe to ship in frontend code —
  Row Level Security only allows `SELECT`, never writes.
- **Writes** always go through the `save-content` Edge Function, which
  checks the admin token and then uses the *service role key* — which
  never leaves the server — to actually update the row. The browser never
  holds a credential capable of writing on its own.
- This app ships pointed at a working demo Supabase project (see
  `src/lib/supabaseClient.js`) so it runs immediately. **For your own
  deployment, create your own Supabase project** (free tier is enough) —
  see [Pointing this at your own Supabase project](#pointing-this-at-your-own-supabase-project) below.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd aes-website
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).
It talks straight to Supabase, so there's no separate backend process to
start.

To create a production build:

```bash
npm run build
npm run preview
```

The `dist/` folder this produces is a plain static site — deploy it to
Netlify, Vercel, GitHub Pages, S3, or any static host. There's no Node
server to run in production; Supabase *is* the backend.

## Using the Admin Panel

1. Click **Admin Login** in the top bar (or go to `/admin/login`).
2. Sign in with **admin / admin**.
3. Use the sidebar to jump between Site Settings, Home Page, About Page,
   Institutions, Photo Gallery, Video Gallery, Alumni, Contact Page,
   Footer, and Backup & Reset.
4. Edits save as you type (after a brief pause), and a status bar at the
   top of every section shows **Saving…**, then **Saved to the live site
   · last saved HH:MM:SS**. There's also a **Save now** button for an
   explicit, immediate save.
5. Click **View site ↗** in the sidebar to check your changes — and feel
   free to check from a completely different browser or device. Since
   content lives in Supabase, it'll be there too.

### If something won't save

- The save bar will say **"Couldn't reach the save service…"** if the
  `save-content` Edge Function can't be reached, or **"You're not signed
  in as admin"** if your session token is missing — log out and back in.
- Open your browser's dev tools console for the underlying error if a
  save keeps failing; both Edge Functions log details on the Supabase
  dashboard (Project → Edge Functions → Logs).
- This Admin Panel only edits **this project's own Supabase data**. It
  has no connection to the real `aes.edu.in` and can never change that site.

## Pointing this at your own Supabase project

This project ships pointed at a shared demo Supabase project so it works
out of the box. For any real deployment, create your **own** project so
you're not sharing a database with anyone else who downloads this code.
Everything you need is already in this repo, under `supabase/`:

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/migrations/0001_create_aes_site_content.sql`.
   It creates the `aes_site_content` table and its public-read policy
   (no write policy is created on purpose — see the comments in that file).
3. Seed the row with this project's starting content — in the SQL editor,
   convert `src/data/defaultContent.js`'s object to JSON and run the
   `insert` statement shown at the bottom of that same migration file.
4. Deploy the two Edge Functions with the
   [Supabase CLI](https://supabase.com/docs/guides/functions/deploy):

   ```bash
   supabase link --project-ref your-project-ref
   supabase functions deploy admin-login
   supabase functions deploy save-content
   ```

   Their source is at `supabase/functions/admin-login/index.ts` and
   `supabase/functions/save-content/index.ts`. To use credentials other
   than `admin`/`admin`, set secrets before deploying:

   ```bash
   supabase secrets set ADMIN_USERNAME=youradmin ADMIN_PASSWORD=yourpassword ADMIN_TOKEN=$(openssl rand -hex 32)
   ```
5. Copy `.env.example` to `.env` and fill in your project's URL and
   public ("anon"/"publishable") key from **Project Settings → API**:

   ```bash
   cp .env.example .env
   ```

6. Restart `npm run dev` (Vite only reads `.env` at startup).

## Notes on the placeholder images

Every image slot on the real site (hero banners, school photos, gallery
thumbnails, staff/trustee portraits, the campus map) has been replaced
with a `ColorBox` component — a flat color panel you can recolor from the
Admin Panel. Swap in real `<img>` tags later by editing the page
components in `src/pages/` once you have real photography to use.

## Project structure

```
src/
  admin/             Admin Panel (login, layout, one editor per section)
  components/        Shared UI: Header, Footer, ColorBox, Pathway, etc.
  context/           ContentContext (site data) and AuthContext (login)
  data/              defaultContent.js — the starting/fallback content
  lib/               supabaseClient.js — Supabase project URL + public key
  pages/             One file per public page
  router/            Minimal built-in client-side router
  utils/             Small immutable-update helpers used by the admin forms
  index.css          Design tokens + all styling
supabase/
  functions/         Source for the admin-login and save-content Edge Functions
  migrations/        SQL to create the content table + its RLS policy
```

The functions and migration under `supabase/` are reference copies for
setting up your own project (see above) — they aren't run by `npm`
anything; you deploy them straight to Supabase with its CLI.
