import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// Simple, fixed admin credentials by default (admin / admin), overridable
// via the ADMIN_USERNAME / ADMIN_PASSWORD / ADMIN_TOKEN function secrets
// (Project Settings → Edge Functions → Manage secrets, or
// `supabase secrets set ADMIN_PASSWORD=...`).
const ADMIN_USERNAME = Deno.env.get("ADMIN_USERNAME") ?? "admin";
const ADMIN_PASSWORD = Deno.env.get("ADMIN_PASSWORD") ?? "admin";
const ADMIN_TOKEN = Deno.env.get("ADMIN_TOKEN") ?? "aes-admin-static-token-change-me";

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
    const { username, password } = await req.json();

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ token: ADMIN_TOKEN }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Incorrect username or password." }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (_err) {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
