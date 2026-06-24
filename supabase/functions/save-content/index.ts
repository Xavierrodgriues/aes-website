import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

// This function is the ONLY way the site_content row can be written. It
// checks a simple admin token (handed out by the admin-login function)
// and then writes using the service role key, which bypasses Row Level
// Security. The service role key never leaves this server-side function.
const ADMIN_TOKEN = Deno.env.get("ADMIN_TOKEN") ?? "aes-admin-static-token-change-me";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { token, content } = await req.json();

    if (!token || token !== ADMIN_TOKEN) {
      return new Response(JSON.stringify({ error: "Not authorized." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!content || typeof content !== "object" || Array.isArray(content)) {
      return new Response(JSON.stringify({ error: "Missing or invalid content payload." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
    const { error } = await supabase
      .from("aes_site_content")
      .upsert({ id: 1, data: content, updated_at: new Date().toISOString() });

    if (error) {
      console.error("save-content upsert error", error);
      return new Response(JSON.stringify({ error: "Could not save site content." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("save-content error", err);
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
