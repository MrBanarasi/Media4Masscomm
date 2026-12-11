// Supabase Edge Function: trigger-publish
// Verifies authenticated Supabase user JWT, then securely dispatches GitHub Actions rebuild
// Required Supabase Secrets:
//   GITHUB_PUBLISH_PAT  (GitHub Fine-Grained PAT with Actions/Contents read+write)
//   GITHUB_REPO         (default: "mrbanarasi/Media4Masscomm")

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const githubPat = Deno.env.get("GITHUB_PUBLISH_PAT") ?? "";
    const githubRepo = Deno.env.get("GITHUB_REPO") || "mrbanarasi/Media4Masscomm";

    if (!supabaseUrl || !supabaseAnonKey) {
      return new Response(JSON.stringify({ error: "Supabase env not configured." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
    if (!githubPat) {
      return new Response(JSON.stringify({ error: "GITHUB_PUBLISH_PAT secret missing on Edge Function." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const client = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    const { data: { user }, error: authErr } = await client.auth.getUser();
    if (authErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized: valid admin login required." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    const ghRes = await fetch(`https://api.github.com/repos/${githubRepo}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${githubPat}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "m4m-supabase-publisher"
      },
      body: JSON.stringify({
        event_type: "blog_publish",
        client_payload: {
          triggered_by: user.email || user.id,
          timestamp: new Date().toISOString()
        }
      })
    });

    if (!ghRes.ok) {
      const text = await ghRes.text();
      return new Response(
        JSON.stringify({ error: `GitHub dispatch failed (${ghRes.status}): ${text}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, message: "GitHub Actions static rebuild dispatched." }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err?.message || err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
});

