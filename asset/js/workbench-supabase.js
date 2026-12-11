// Optional Supabase Editorial Adapter for Media 4 Masscomm Workbench
// Uses public Project URL + Anon Key ONLY (protected by RLS).
// Never stores service_role keys or GitHub PATs in browser code or storage.

(function (root) {
  "use strict";

  const CFG_KEY = "m4m_supabase_public_cfg_v1";
  let cachedClient = null;
  let cachedCfgStr = "";

  function decodeJwtRole(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length !== 3) return "";
      const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
      return payload && payload.role ? String(payload.role) : "";
    } catch (_) {
      return "";
    }
  }

  function getConfig() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.url && parsed.anonKey) return parsed;
    } catch (_) {}
    return null;
  }

  function saveConfig(url, anonKey) {
    const cleanUrl = String(url || "").trim().replace(/\/+$/, "");
    const cleanKey = String(anonKey || "").trim();
    if (!cleanUrl || !cleanKey) {
      throw new Error("Both Supabase Project URL and Public Anon Key are required.");
    }
    if (decodeJwtRole(cleanKey) === "service_role") {
      throw new Error("SECURITY BLOCKED: Do NOT paste a service_role key into the browser! Use only the public anon key.");
    }
    localStorage.setItem(CFG_KEY, JSON.stringify({ url: cleanUrl, anonKey: cleanKey }));
    cachedClient = null;
    cachedCfgStr = "";
  }

  function clearConfig() {
    localStorage.removeItem(CFG_KEY);
    cachedClient = null;
    cachedCfgStr = "";
  }

  function isConfigured() {
    return Boolean(getConfig());
  }

  async function getClient() {
    const cfg = getConfig();
    if (!cfg) throw new Error("Supabase is not configured.");
    const cfgStr = `${cfg.url}|${cfg.anonKey}`;
    if (cachedClient && cachedCfgStr === cfgStr) return cachedClient;

    const mod = await import("https://esm.sh/@supabase/supabase-js@2");
    cachedClient = mod.createClient(cfg.url, cfg.anonKey);
    cachedCfgStr = cfgStr;
    return cachedClient;
  }

  async function getSession() {
    if (!isConfigured()) return null;
    const client = await getClient();
    const { data, error } = await client.auth.getSession();
    if (error) return null;
    return data && data.session ? data.session : null;
  }

  async function signIn(email, password) {
    const client = await getClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message || "Supabase authentication failed.");
    return data.session;
  }

  async function signOut() {
    if (!isConfigured()) return;
    const client = await getClient();
    await client.auth.signOut();
  }

  function mapRowToPost(row) {
    return {
      id: row.id,
      slug: row.slug,
      status: row.status,
      title: row.title,
      category: row.category,
      author: row.author,
      date: row.date,
      updatedDate: row.updated_date,
      readTime: row.read_time,
      coverImage: row.cover_image,
      coverAlt: row.cover_alt,
      excerpt: row.excerpt,
      content: row.content,
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
      focusKeyword: row.focus_keyword,
      secondaryKeywords: row.secondary_keywords,
      canonicalUrl: row.canonical_url,
      ogTitle: row.og_title,
      ogDescription: row.og_description,
      ogImage: row.og_image,
      robots: row.robots
    };
  }

  function mapPostToRow(p) {
    return {
      id: p.id,
      slug: p.slug,
      status: p.status,
      title: p.title,
      category: p.category,
      author: p.author,
      date: p.date,
      updated_date: p.updatedDate,
      read_time: p.readTime,
      cover_image: p.coverImage,
      cover_alt: p.coverAlt,
      excerpt: p.excerpt,
      content: p.content,
      seo_title: p.seoTitle,
      seo_description: p.seoDescription,
      focus_keyword: p.focusKeyword,
      secondary_keywords: p.secondaryKeywords,
      canonical_url: p.canonicalUrl,
      og_title: p.ogTitle,
      og_description: p.ogDescription,
      og_image: p.ogImage,
      robots: p.robots,
      updated_at: new Date().toISOString()
    };
  }

  async function fetchAll() {
    const client = await getClient();
    const { data: rows, error: pErr } = await client
      .from("blog_posts")
      .select("*")
      .order("date", { ascending: false });
    if (pErr) throw new Error(pErr.message);

    const { data: rRows, error: rErr } = await client
      .from("blog_redirects")
      .select("from_slug,to_slug");
    if (rErr) throw new Error(rErr.message);

    return {
      posts: (rows || []).map(mapRowToPost),
      redirects: (rRows || []).map(r => ({ fromSlug: r.from_slug, toSlug: r.to_slug }))
    };
  }

  async function upsertPost(post, redirectRecord) {
    const client = await getClient();
    const { error } = await client.from("blog_posts").upsert(mapPostToRow(post), { onConflict: "id" });
    if (error) throw new Error(error.message);

    if (redirectRecord && redirectRecord.fromSlug && redirectRecord.toSlug) {
      const { error: rErr } = await client.from("blog_redirects").upsert(
        { from_slug: redirectRecord.fromSlug, to_slug: redirectRecord.toSlug },
        { onConflict: "from_slug" }
      );
      if (rErr) throw new Error(rErr.message);
    }
  }

  async function deletePost(id) {
    const client = await getClient();
    const { error } = await client.from("blog_posts").delete().eq("id", id);
    if (error) throw new Error(error.message);
  }

  async function seedPosts(posts) {
    const client = await getClient();
    const rows = (posts || []).map(mapPostToRow);
    const { error } = await client.from("blog_posts").upsert(rows, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }

  async function uploadImage(blob, fileNameHint = "cover.webp") {
    const client = await getClient();
    const cleanName = `${Date.now()}-${String(fileNameHint).replace(/[^a-z0-9._-]/gi, "-")}`;
    const { error } = await client.storage.from("blog-images").upload(cleanName, blob, {
      cacheControl: "31536000",
      upsert: false,
      contentType: blob.type || "image/webp"
    });
    if (error) throw new Error(error.message);

    const { data } = client.storage.from("blog-images").getPublicUrl(cleanName);
    return data.publicUrl;
  }

  async function triggerRebuild() {
    const client = await getClient();
    const { data, error } = await client.functions.invoke("trigger-publish", { body: {} });
    if (error) throw new Error(error.message || "Edge Function trigger failed.");
    if (data && data.error) throw new Error(data.error);
    return data;
  }

  root.M4MSupabaseAdapter = {
    getConfig,
    saveConfig,
    clearConfig,
    isConfigured,
    getSession,
    signIn,
    signOut,
    fetchAll,
    upsertPost,
    deletePost,
    seedPosts,
    uploadImage,
    triggerRebuild
  };
})(window);

