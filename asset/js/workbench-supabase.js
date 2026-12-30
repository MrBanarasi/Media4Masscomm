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

  // ---- Visitor Public Client (scoped by x-m4m-session header) ----
  async function getVisitorClient(pubCfg, sessionToken) {
    const cfg = pubCfg && pubCfg.url && pubCfg.anonKey ? pubCfg : getConfig();
    if (!cfg) return null;
    const mod = await import("https://esm.sh/@supabase/supabase-js@2");
    return mod.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        headers: sessionToken ? { "x-m4m-session": sessionToken } : {}
      }
    });
  }

  async function publicReadSupportStatus(pubCfg) {
    try {
      const client = await getVisitorClient(pubCfg, "");
      if (!client) return null;
      const { data, error } = await client.from("support_status").select("*").eq("id", "global").maybeSingle();
      if (error) return null;
      return data || null;
    } catch (_) {
      return null;
    }
  }

  async function publicSubmitLead(pubCfg, lead) {
    try {
      const client = await getVisitorClient(pubCfg, "");
      if (!client) return false;
      const { error } = await client.from("crm_leads").insert({
        id: lead.id,
        source: lead.source || "ChatBOT",
        status: lead.status || "New",
        name: lead.name || "",
        phone: lead.phone || "",
        email: lead.email || "",
        company: lead.company || "",
        service: lead.service || "",
        city: lead.city || "",
        details: lead.details || "",
        notes: lead.notes || "",
        chat_session_id: lead.chatSessionId || ""
      });
      return !error;
    } catch (_) {
      return false;
    }
  }

  async function publicUpsertChatSession(pubCfg, session, sessionToken) {
    try {
      const client = await getVisitorClient(pubCfg, sessionToken);
      if (!client) return false;
      const { error } = await client.from("chat_sessions").upsert({
        id: session.id,
        session_token: sessionToken,
        visitor_name: session.visitorName || "Website Visitor",
        visitor_phone: session.visitorPhone || "",
        visitor_email: session.visitorEmail || "",
        visitor_company: session.visitorCompany || "",
        visitor_city: session.visitorCity || "",
        service: session.service || "",
        status: session.status || "active",
        unread_admin: Number(session.unreadAdmin || 0),
        last_message: session.lastMessage || "",
        last_message_at: session.lastMessageAt || new Date().toISOString(),
        updated_at: new Date().toISOString()
      }, { onConflict: "id" });
      return !error;
    } catch (_) {
      return false;
    }
  }

  async function publicInsertChatMessage(pubCfg, msg, sessionToken) {
    try {
      const client = await getVisitorClient(pubCfg, sessionToken);
      if (!client) return false;
      const { error } = await client.from("chat_messages").insert({
        id: msg.id,
        session_id: msg.sessionId,
        sender: msg.sender,
        sender_name: msg.senderName || "",
        message: msg.message,
        created_at: msg.createdAt || new Date().toISOString()
      });
      return !error;
    } catch (_) {
      return false;
    }
  }

  async function publicFetchChatMessages(pubCfg, sessionId, sessionToken) {
    try {
      const client = await getVisitorClient(pubCfg, sessionToken);
      if (!client) return null;
      const { data, error } = await client
        .from("chat_messages")
        .select("*")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true });
      if (error) return null;
      return (data || []).map(r => ({
        id: r.id,
        sessionId: r.session_id,
        sender: r.sender,
        senderName: r.sender_name,
        message: r.message,
        createdAt: r.created_at
      }));
    } catch (_) {
      return null;
    }
  }

  // ---- Admin CRM Operations (JWT + RLS blog_admins) ----
  async function fetchLeads() {
    const client = await getClient();
    const { data, error } = await client.from("crm_leads").select("*").order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({
      id: r.id,
      source: r.source,
      status: r.status,
      name: r.name,
      phone: r.phone,
      email: r.email,
      company: r.company,
      service: r.service,
      city: r.city,
      details: r.details,
      notes: r.notes,
      chatSessionId: r.chat_session_id,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  async function upsertLead(lead) {
    const client = await getClient();
    const { error } = await client.from("crm_leads").upsert({
      id: lead.id,
      source: lead.source || "Manual",
      status: lead.status || "New",
      name: lead.name || "",
      phone: lead.phone || "",
      email: lead.email || "",
      company: lead.company || "",
      service: lead.service || "",
      city: lead.city || "",
      details: lead.details || "",
      notes: lead.notes || "",
      chat_session_id: lead.chatSessionId || "",
      updated_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }

  async function deleteLead(id) {
    const client = await getClient();
    const { error } = await client.from("crm_leads").delete().eq("id", id);
    if (error) throw new Error(error.message);
  }

  async function fetchChatSessions() {
    const client = await getClient();
    const { data, error } = await client
      .from("chat_sessions")
      .select("*")
      .order("last_message_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({
      id: r.id,
      visitorName: r.visitor_name,
      visitorPhone: r.visitor_phone,
      visitorEmail: r.visitor_email,
      visitorCompany: r.visitor_company,
      visitorCity: r.visitor_city,
      service: r.service,
      status: r.status,
      unreadAdmin: r.unread_admin,
      lastMessage: r.last_message,
      lastMessageAt: r.last_message_at,
      createdAt: r.created_at
    }));
  }

  async function fetchChatMessagesAdmin(sessionId) {
    const client = await getClient();
    const { data, error } = await client
      .from("chat_messages")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({
      id: r.id,
      sessionId: r.session_id,
      sender: r.sender,
      senderName: r.sender_name,
      message: r.message,
      createdAt: r.created_at
    }));
  }

  async function sendSupportReply(sessionId, text, agentName) {
    const client = await getClient();
    const msgId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date().toISOString();
    const { error: mErr } = await client.from("chat_messages").insert({
      id: msgId,
      session_id: sessionId,
      sender: "support",
      sender_name: agentName || "M4M Support Team",
      message: text,
      created_at: now
    });
    if (mErr) throw new Error(mErr.message);

    const { error: sErr } = await client.from("chat_sessions").update({
      status: "live_support",
      unread_admin: 0,
      last_message: text,
      last_message_at: now,
      updated_at: now
    }).eq("id", sessionId);
    if (sErr) throw new Error(sErr.message);
  }

  async function updateChatSessionAdmin(sessionId, patch) {
    const client = await getClient();
    const { error } = await client.from("chat_sessions").update({
      ...patch,
      updated_at: new Date().toISOString()
    }).eq("id", sessionId);
    if (error) throw new Error(error.message);
  }

  async function getSupportStatusAdmin() {
    const client = await getClient();
    const { data, error } = await client.from("support_status").select("*").eq("id", "global").maybeSingle();
    if (error) throw new Error(error.message);
    return data || { id: "global", is_online: false, agent_name: "M4M Support Team" };
  }

  async function setSupportStatus(isOnline, agentName) {
    const client = await getClient();
    const { error } = await client.from("support_status").upsert({
      id: "global",
      is_online: Boolean(isOnline),
      agent_name: agentName || "M4M Support Team",
      updated_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }

  async function fetchChatbotKnowledgeAdmin() {
    const client = await getClient();
    const { data, error } = await client.from("chatbot_knowledge").select("key, payload, updated_at");
    if (error) throw new Error(error.message);
    const out = {};
    (data || []).forEach(r => { out[r.key] = r.payload; });
    return out;
  }

  async function upsertChatbotKnowledgeAdmin(key, payload) {
    const client = await getClient();
    const { error } = await client.from("chatbot_knowledge").upsert({
      key,
      payload,
      updated_at: new Date().toISOString()
    }, { onConflict: "key" });
    if (error) throw new Error(error.message);
  }

  async function fetchContacts() {
    const client = await getClient();
    const { data, error } = await client.from("crm_contacts").select("*").order("updated_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      email: r.email,
      company: r.company,
      city: r.city,
      role: r.role,
      tags: r.tags,
      source: r.source,
      notes: r.notes,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  async function upsertContact(contact) {
    const client = await getClient();
    const { error } = await client.from("crm_contacts").upsert({
      id: contact.id,
      name: contact.name || "",
      phone: contact.phone || "",
      email: contact.email || "",
      company: contact.company || "",
      city: contact.city || "",
      role: contact.role || "",
      tags: contact.tags || "",
      source: contact.source || "Manual",
      notes: contact.notes || "",
      updated_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }

  async function deleteContact(id) {
    const client = await getClient();
    const { error } = await client.from("crm_contacts").delete().eq("id", id);
    if (error) throw new Error(error.message);
  }

  async function fetchAppointments() {
    const client = await getClient();
    const { data, error } = await client
      .from("crm_appointments")
      .select("*")
      .order("appointment_date", { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map(r => ({
      id: r.id,
      title: r.title,
      clientName: r.client_name,
      phone: r.phone,
      email: r.email,
      company: r.company,
      meetingType: r.meeting_type,
      date: r.appointment_date,
      time: r.appointment_time,
      assignedTo: r.assigned_to,
      location: r.location_or_link,
      status: r.status,
      leadId: r.lead_id,
      notes: r.notes,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  async function upsertAppointment(appt) {
    const client = await getClient();
    const { error } = await client.from("crm_appointments").upsert({
      id: appt.id,
      title: appt.title || "",
      client_name: appt.clientName || "",
      phone: appt.phone || "",
      email: appt.email || "",
      company: appt.company || "",
      meeting_type: appt.meetingType || "Site Recce",
      appointment_date: appt.date || "",
      appointment_time: appt.time || "",
      assigned_to: appt.assignedTo || "Shikha Sharma",
      location_or_link: appt.location || "",
      status: appt.status || "Scheduled",
      lead_id: appt.leadId || "",
      notes: appt.notes || "",
      updated_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error) throw new Error(error.message);
  }

  async function deleteAppointment(id) {
    const client = await getClient();
    const { error } = await client.from("crm_appointments").delete().eq("id", id);
    if (error) throw new Error(error.message);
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
    triggerRebuild,
    publicReadSupportStatus,
    publicSubmitLead,
    publicUpsertChatSession,
    publicInsertChatMessage,
    publicFetchChatMessages,
    fetchLeads,
    upsertLead,
    deleteLead,
    fetchContacts,
    upsertContact,
    deleteContact,
    fetchAppointments,
    upsertAppointment,
    deleteAppointment,
    fetchChatSessions,
    fetchChatMessagesAdmin,
    sendSupportReply,
    updateChatSessionAdmin,
    getSupportStatusAdmin,
    setSupportStatus,
    fetchChatbotKnowledgeAdmin,
    upsertChatbotKnowledgeAdmin
  };
})(window);

