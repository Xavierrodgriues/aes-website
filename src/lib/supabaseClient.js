import { createClient } from "@supabase/supabase-js";

// These defaults point at the Supabase project that was provisioned for
// this demo, so the site works immediately after `npm install && npm run dev`.
// For your own deployment, create your own Supabase project and override
// both values with a `.env` file (see `.env.example`) so you're not sharing
// a database with anyone else who downloads this code.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://nvcvpzxnildijckumjhf.supabase.co";

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_fRU4Ae1AzU1v8SniCv1O7A_EDSAljTT";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CONTENT_TABLE = "aes_site_content";
export const CONTENT_ROW_ID = 1;
