// Media 4 Masscomm Private CRM — Leads Pipeline, Live Support Chat & Blog Operations
document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("crmLoginSection");
  const dashboard = document.getElementById("crmDashboard");
  if (!loginSection || !dashboard) return;

  const engine = window.M4MBlogEngine;
  const sb = window.M4MSupabaseAdapter;
  const bridge = window.M4MCrmBridge;

  const CRM_SESSION_KEY = "m4m_wb_auth_session";
  const CRM_USER = "admin";
  const CRM_PASS_HASH = "7e35612b9753131b771d054becdd8f5b82c886878dff56e059f926ca57d6416e";

  const loginForm = document.getElementById("crmLoginForm");
  const userInput = document.getElementById("crmUsername");
  const passInput = document.getElementById("crmPassword");
  const userLabel = document.getElementById("crmUserLabel");
  const loginError = document.getElementById("crmLoginError");
  const authNotice = document.getElementById("crmAuthNoticeBox");
  const logoutBtn = document.getElementById("crmLogoutBtn");

  const sbUrlEl = document.getElementById("crmSbUrl");
  const sbAnonEl = document.getElementById("crmSbAnonKey");
  const sbSaveBtn = document.getElementById("crmSbSaveBtn");
  const sbClearBtn = document.getElementById("crmSbClearBtn");
  const sbStatusEl = document.getElementById("crmSbStatus");

  const statusBanner = document.getElementById("crmStatusBanner");
  const agentNameInput = document.getElementById("crmAgentName");
  const toggleOnlineBtn = document.getElementById("crmToggleOnlineBtn");
  const refreshBtn = document.getElementById("crmRefreshBtn");
  const waitingBadge = document.getElementById("crmWaitingBadge");

  const kpiTotalLeads = document.getElementById("kpiTotalLeads");
  const kpiLeadSources = document.getElementById("kpiLeadSources");
  const kpiNewLeads = document.getElementById("kpiNewLeads");
  const kpiTotalChats = document.getElementById("kpiTotalChats");
  const kpiWaitingChats = document.getElementById("kpiWaitingChats");
  const kpiTotalBlogs = document.getElementById("kpiTotalBlogs");
  const kpiDraftBlogs = document.getElementById("kpiDraftBlogs");

  const leadSearchEl = document.getElementById("crmLeadSearch");
  const sourceFilterEl = document.getElementById("crmSourceFilter");
  const statusFilterEl = document.getElementById("crmStatusFilter");
  const leadsTbody = document.getElementById("crmLeadsTbody");
  const leadsEmpty = document.getElementById("crmLeadsEmpty");
  const addLeadBtn = document.getElementById("crmAddLeadBtn");
  const addLeadModal = document.getElementById("crmAddLeadModal");
  const closeAddModalBtn = document.getElementById("crmCloseAddModalBtn");
  const addLeadForm = document.getElementById("crmAddLeadForm");
  const exportCsvBtn = document.getElementById("crmExportCsvBtn");

  const chatFilterEl = document.getElementById("crmChatFilter");
  const chatSessionList = document.getElementById("crmChatSessionList");
  const activeChatName = document.getElementById("crmActiveChatName");
  const activeChatMeta = document.getElementById("crmActiveChatMeta");
  const activeChatControls = document.getElementById("crmActiveChatControls");
  const markResolvedBtn = document.getElementById("crmMarkResolvedBtn");
  const chatHistoryBox = document.getElementById("crmChatHistoryBox");
  const replyForm = document.getElementById("crmReplyForm");
  const replyInput = document.getElementById("crmReplyInput");
  const replySendBtn = document.getElementById("crmReplySendBtn");

  const blogSearchEl = document.getElementById("crmBlogSearch");
  const blogStatusFilterEl = document.getElementById("crmBlogStatusFilter");
  const blogsTbody = document.getElementById("crmBlogsTbody");
  const rebuildBtn = document.getElementById("crmRebuildBtn");

  const publicSnippetBox = document.getElementById("crmPublicSnippetBox");
  const snippetPre = document.getElementById("crmSnippetPre");
  const copySnippetBtn = document.getElementById("crmCopySnippetBtn");

  const botConfigForm = document.getElementById("crmBotConfigForm");
  const botAvatarPreview = document.getElementById("crmBotAvatarPreview");
  const botNameInput = document.getElementById("crmBotNameInput");
  const botRoleInput = document.getElementById("crmBotRoleInput");
  const botAvatarInput = document.getElementById("crmBotAvatarInput");
  const botWelcomeEn = document.getElementById("crmBotWelcomeEn");
  const botWelcomeHi = document.getElementById("crmBotWelcomeHi");
  const botReadBlogsChk = document.getElementById("crmBotReadBlogsChk");
  const botAutoHinglishChk = document.getElementById("crmBotAutoHinglishChk");
  const indexedBlogsCount = document.getElementById("crmIndexedBlogsCount");
  const blogsAutoCount = document.getElementById("crmBlogsAutoCount");

  const botSimForm = document.getElementById("crmBotSimForm");
  const botSimInput = document.getElementById("crmBotSimInput");
  const botSimMeta = document.getElementById("crmBotSimMeta");
  const botSimOutput = document.getElementById("crmBotSimOutput");

  const qaForm = document.getElementById("crmQaForm");
  const qaEditId = document.getElementById("crmQaEditId");
  const qaQuestion = document.getElementById("crmQaQuestion");
  const qaKeywords = document.getElementById("crmQaKeywords");
  const qaCategory = document.getElementById("crmQaCategory");
  const qaAnswerEn = document.getElementById("crmQaAnswerEn");
  const qaAnswerHi = document.getElementById("crmQaAnswerHi");
  const qaLink = document.getElementById("crmQaLink");
  const qaCancelEditBtn = document.getElementById("crmQaCancelEditBtn");
  const qaCountEl = document.getElementById("crmQaCount");
  const qaTbody = document.getElementById("crmQaTbody");
  const qaFileInput = document.getElementById("crmQaFileInput");
  const downloadQaTemplateBtn = document.getElementById("crmDownloadQaTemplateBtn");
  const exportQaCsvBtn = document.getElementById("crmExportQaCsvBtn");

  const articleForm = document.getElementById("crmArticleForm");
  const articleEditId = document.getElementById("crmArticleEditId");
  const articleTitle = document.getElementById("crmArticleTitle");
  const articleKeywords = document.getElementById("crmArticleKeywords");
  const articleUrl = document.getElementById("crmArticleUrl");
  const articleContent = document.getElementById("crmArticleContent");
  const articleCancelEditBtn = document.getElementById("crmArticleCancelEditBtn");
  const articlesCountEl = document.getElementById("crmArticlesCount");
  const articlesListEl = document.getElementById("crmArticlesList");
  const articleFileInput = document.getElementById("crmArticleFileInput");
  const resetQaDefaultsBtn = document.getElementById("crmResetQaDefaultsBtn");
  const chatMacrosBar = document.getElementById("crmChatMacrosBar");
  const macrosCountEl = document.getElementById("crmMacrosCount");
  const macroForm = document.getElementById("crmMacroForm");
  const macroLabelInput = document.getElementById("crmMacroLabel");
  const macroTextInput = document.getElementById("crmMacroText");
  const macrosListEl = document.getElementById("crmMacrosList");

  let supabaseAuthed = false;
  let leadsState = [];
  let chatSessionsState = [];
  let activeSessionId = "";
  let blogsState = [];
  let qaState = [];
  let articlesState = [];
  let macrosState = [];
  let botConfigState = {};
  let supportStatusState = { is_online: false, agent_name: "M4M Support Team" };
  let syncTimer = null;

  const isSupabaseMode = () => Boolean(sb && sb.isConfigured());
  const esc = (s) => String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const showBanner = (msg, isErr = false) => {
    if (!statusBanner) return;
    statusBanner.textContent = msg;
    statusBanner.className = isErr
      ? "p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-red-300 text-xs"
      : "p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs";
    statusBanner.classList.remove("hidden");
    setTimeout(() => statusBanner.classList.add("hidden"), 5000);
  };

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function refreshAuthUi() {
    const active = isSupabaseMode();
    const cfg = sb ? sb.getConfig() : null;
    if (cfg) {
      if (sbUrlEl) sbUrlEl.value = cfg.url || "";
      if (sbAnonEl) sbAnonEl.value = cfg.anonKey || "";
    }
    if (userLabel) userLabel.textContent = active ? "Admin Email" : "Username";
    if (userInput) userInput.placeholder = active ? "admin@media4masscomm.com" : "Enter username";
    if (authNotice) {
      authNotice.innerHTML = active
        ? "<strong>Supabase Auth Active:</strong> Sign in with your Supabase admin email &amp; password (JWT + RLS enforced)."
        : "<strong>Local Mode Notice:</strong> Without Supabase connected, CRM syncs leads &amp; live chats in local browser tabs only. Connect Supabase below for multi-device live chat &amp; cloud storage.";
    }
    if (publicSnippetBox && snippetPre && active && supabaseAuthed && cfg) {
      publicSnippetBox.classList.remove("hidden");
      snippetPre.textContent = `supabasePublic: {\n  url: "${cfg.url}",\n  anonKey: "${cfg.anonKey}"\n},`;
    } else if (publicSnippetBox) {
      publicSnippetBox.classList.add("hidden");
    }
  }

  // ---- Tab Switching ----
  const tabBtns = document.querySelectorAll(".crm-tab-btn");
  const tabPanels = document.querySelectorAll(".crm-tab-panel");
  function switchTab(name) {
    tabBtns.forEach(btn => {
      const act = btn.getAttribute("data-crm-tab") === name;
      btn.className = act
        ? "crm-tab-btn px-4 py-2 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs sm:text-sm"
        : "crm-tab-btn px-4 py-2 rounded-xl border gold-border text-amber-300 font-semibold text-xs sm:text-sm hover:bg-amber-400/10 transition";
    });
    tabPanels.forEach(p => p.classList.add("hidden"));
    const targetId = name === "leads"
      ? "crmTabLeads"
      : name === "chat"
        ? "crmTabChat"
        : name === "chatbot"
          ? "crmTabChatbot"
          : "crmTabBlogs";
    const el = document.getElementById(targetId);
    if (el) el.classList.remove("hidden");
  }
  tabBtns.forEach(btn => btn.addEventListener("click", () => switchTab(btn.getAttribute("data-crm-tab"))));

  // ---- Data Sync ----
  async function loadAllData() {
    // 1. Support Status
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        supportStatusState = await sb.getSupportStatusAdmin();
      } catch (_) {}
    } else if (bridge) {
      supportStatusState = bridge.getSupportStatusLocal();
    }
    renderSupportStatusBtn();

    // 2. Leads
    const localLeads = bridge ? bridge.getLeads() : [];
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloudLeads = await sb.fetchLeads();
        const byId = new Map(cloudLeads.map(l => [l.id, l]));
        localLeads.forEach(l => { if (!byId.has(l.id)) byId.set(l.id, l); });
        leadsState = Array.from(byId.values()).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      } catch (_) {
        leadsState = localLeads;
      }
    } else {
      leadsState = localLeads;
    }

    // 3. Chat Sessions
    const localChats = bridge ? bridge.getChatSessions() : [];
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloudChats = await sb.fetchChatSessions();
        const byId = new Map(cloudChats.map(c => [c.id, c]));
        localChats.forEach(c => { if (!byId.has(c.id)) byId.set(c.id, c); });
        chatSessionsState = Array.from(byId.values()).sort((a, b) => String(b.lastMessageAt).localeCompare(String(a.lastMessageAt)));
      } catch (_) {
        chatSessionsState = localChats;
      }
    } else {
      chatSessionsState = localChats;
    }

    // 4. Blogs
    let posts = [];
    try {
      const saved = localStorage.getItem("m4m_blog_posts_v1");
      if (saved) posts = JSON.parse(saved);
    } catch (_) {}
    if (!Array.isArray(posts) || !posts.length) {
      posts = Array.isArray(window.M4M_DEFAULT_BLOGS) ? [...window.M4M_DEFAULT_BLOGS] : [];
    }
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloud = await sb.fetchAll();
        if (Array.isArray(cloud.posts) && cloud.posts.length) posts = cloud.posts;
      } catch (_) {}
    }
    blogsState = posts.map(p => (engine ? engine.normalizePost(p) : p));

    // 5. Chatbot Knowledge (Config, Q&As, Custom Training Articles, Pre-Reply Macros)
    if (isSupabaseMode() && supabaseAuthed && typeof sb.fetchChatbotKnowledgeAdmin === "function") {
      try {
        const cloudKb = await sb.fetchChatbotKnowledgeAdmin();
        if (cloudKb.config && bridge) bridge.saveChatbotConfig(cloudKb.config);
        if (Array.isArray(cloudKb.qa) && bridge) bridge.saveChatbotQa(cloudKb.qa);
        if (Array.isArray(cloudKb.articles) && bridge) bridge.saveChatbotArticles(cloudKb.articles);
        if (Array.isArray(cloudKb.macros) && bridge) bridge.saveSupportMacros(cloudKb.macros);
      } catch (_) {}
    }
    botConfigState = bridge ? bridge.getChatbotConfig() : {};
    qaState = bridge ? bridge.getChatbotQa() : [];
    articlesState = bridge ? bridge.getChatbotArticles() : [];
    macrosState = bridge && typeof bridge.getSupportMacros === "function" ? bridge.getSupportMacros() : [];

    renderKpis();
    renderLeadsTable();
    renderChatSessionsList();
    renderChatMacrosBar();
    if (activeSessionId) await renderActiveChatThread(activeSessionId);
    renderBlogsTable();
    renderChatbotTrainingUi();
  }

  function renderSupportStatusBtn() {
    if (!toggleOnlineBtn) return;
    const on = Boolean(supportStatusState.is_online);
    if (agentNameInput && supportStatusState.agent_name && document.activeElement !== agentNameInput) {
      agentNameInput.value = supportStatusState.agent_name;
    }
    toggleOnlineBtn.className = on
      ? "px-4 py-2 rounded-xl border border-emerald-400 bg-emerald-500/20 text-emerald-300 text-xs font-semibold transition"
      : "px-4 py-2 rounded-xl border border-zinc-600 bg-zinc-950 text-zinc-300 text-xs font-semibold hover:border-amber-400 transition";
    toggleOnlineBtn.textContent = on
      ? "🟢 Support Online (Live Chat ON)"
      : "⚫ Support Offline (Click to Go Live)";
  }

  function renderKpis() {
    const newCount = leadsState.filter(l => l.status === "New").length;
    const waitingCount = chatSessionsState.filter(c => c.status === "waiting_support" || c.unreadAdmin > 0).length;
    const pubBlogs = blogsState.filter(b => b.status === "published").length;
    const draftBlogs = blogsState.filter(b => b.status === "draft").length;

    const srcCounts = { ChatBOT: 0, Contact: 0, Career: 0 };
    leadsState.forEach(l => {
      if (srcCounts[l.source] !== undefined) srcCounts[l.source]++;
    });

    if (kpiTotalLeads) kpiTotalLeads.textContent = String(leadsState.length);
    if (kpiLeadSources) kpiLeadSources.textContent = `${srcCounts.ChatBOT} ChatBOT • ${srcCounts.Contact} Contact • ${srcCounts.Career} Career`;
    if (kpiNewLeads) kpiNewLeads.textContent = String(newCount);
    if (kpiTotalChats) kpiTotalChats.textContent = String(chatSessionsState.length);
    if (kpiWaitingChats) kpiWaitingChats.textContent = `${waitingCount} waiting for reply`;
    if (kpiTotalBlogs) kpiTotalBlogs.textContent = String(pubBlogs);
    if (kpiDraftBlogs) kpiDraftBlogs.textContent = `${draftBlogs} drafts`;

    if (waitingBadge) {
      waitingBadge.textContent = String(waitingCount);
      waitingBadge.classList.toggle("hidden", waitingCount === 0);
    }
  }

  // ---- Leads Pipeline ----
  const STATUS_OPTIONS = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Closed"];

  function renderLeadsTable() {
    if (!leadsTbody) return;
    const q = (leadSearchEl ? leadSearchEl.value : "").trim().toLowerCase();
    const src = sourceFilterEl ? sourceFilterEl.value : "all";
    const st = statusFilterEl ? statusFilterEl.value : "all";

    const filtered = leadsState.filter(l => {
      const sOk = src === "all" || l.source === src;
      const stOk = st === "all" || l.status === st;
      const txtOk = !q || [l.name, l.phone, l.email, l.company, l.service, l.city, l.notes]
        .some(v => String(v || "").toLowerCase().includes(q));
      return sOk && stOk && txtOk;
    });

    if (!filtered.length) {
      leadsTbody.innerHTML = "";
      if (leadsEmpty) leadsEmpty.classList.remove("hidden");
      return;
    }
    if (leadsEmpty) leadsEmpty.classList.add("hidden");

    leadsTbody.innerHTML = filtered.map(l => {
      const dt = l.createdAt ? new Date(l.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
      const optionsHtml = STATUS_OPTIONS.map(opt =>
        `<option value="${opt}" ${l.status === opt ? "selected" : ""}>${opt}</option>`
      ).join("");
      const chatBtn = l.chatSessionId
        ? `<button type="button" data-open-chat="${esc(l.chatSessionId)}" class="px-2.5 py-1 rounded-lg border gold-border text-amber-300 text-[11px] hover:bg-amber-400 hover:text-black transition">View Chat</button>`
        : "";
      return `
        <tr class="hover:bg-black/40 transition align-top">
          <td class="py-3 px-3 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/15 text-amber-300 border gold-border">${esc(l.source)}</span>
            <div class="text-[11px] text-zinc-500 mt-1">${esc(dt)}</div>
          </td>
          <td class="py-3 px-3">
            <div class="font-semibold text-white">${esc(l.name || "Unnamed")}</div>
            <div class="text-xs text-zinc-400">${esc(l.company || "—")}</div>
          </td>
          <td class="py-3 px-3 whitespace-nowrap">
            <div><a href="tel:${esc(l.phone)}" class="text-amber-300 hover:underline">${esc(l.phone || "—")}</a></div>
            <div class="text-xs text-zinc-400"><a href="mailto:${esc(l.email)}" class="hover:underline">${esc(l.email || "—")}</a></div>
          </td>
          <td class="py-3 px-3">
            <div class="text-zinc-200 font-medium">${esc(l.service || "—")}</div>
            <div class="text-xs text-zinc-400">${esc(l.city || "—")}</div>
          </td>
          <td class="py-3 px-3">
            <select data-lead-status="${esc(l.id)}" class="bg-black border gold-border rounded-lg px-2.5 py-1 text-xs text-amber-200 focus:outline-none">
              ${optionsHtml}
            </select>
          </td>
          <td class="py-3 px-3 min-w-[160px]">
            <input type="text" data-lead-note="${esc(l.id)}" value="${esc(l.notes || l.details || "")}" placeholder="Add note..."
              class="w-full bg-black/60 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-200 focus:border-amber-400 focus:outline-none" />
          </td>
          <td class="py-3 px-3 text-right whitespace-nowrap space-x-1.5">
            ${chatBtn}
            <button type="button" data-del-lead="${esc(l.id)}" class="px-2 py-1 rounded-lg border border-red-400/40 text-red-300 text-[11px] hover:bg-red-500/20">Del</button>
          </td>
        </tr>`;
    }).join("");

    leadsTbody.querySelectorAll("[data-lead-status]").forEach(sel => {
      sel.addEventListener("change", async () => {
        const id = sel.getAttribute("data-lead-status");
        const lead = leadsState.find(x => x.id === id);
        if (!lead) return;
        lead.status = sel.value;
        lead.updatedAt = new Date().toISOString();
        await persistLeadUpdate(lead);
        renderKpis();
        showBanner(`Lead status updated to "${lead.status}".`);
      });
    });

    leadsTbody.querySelectorAll("[data-lead-note]").forEach(inp => {
      inp.addEventListener("change", async () => {
        const id = inp.getAttribute("data-lead-note");
        const lead = leadsState.find(x => x.id === id);
        if (!lead) return;
        lead.notes = inp.value;
        lead.updatedAt = new Date().toISOString();
        await persistLeadUpdate(lead);
        showBanner("Lead notes saved.");
      });
    });

    leadsTbody.querySelectorAll("[data-open-chat]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const sid = btn.getAttribute("data-open-chat");
        switchTab("chat");
        await renderActiveChatThread(sid);
      });
    });

    leadsTbody.querySelectorAll("[data-del-lead]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-lead");
        if (!confirm("Delete this lead permanently?")) return;
        if (isSupabaseMode() && supabaseAuthed) {
          try { await sb.deleteLead(id); } catch (e) { showBanner(e.message, true); return; }
        }
        leadsState = leadsState.filter(x => x.id !== id);
        if (bridge) bridge.saveLeads(leadsState);
        renderKpis();
        renderLeadsTable();
        showBanner("Lead deleted.");
      });
    });
  }

  async function persistLeadUpdate(lead) {
    if (bridge) bridge.saveLeads(leadsState);
    if (isSupabaseMode() && supabaseAuthed) {
      try { await sb.upsertLead(lead); } catch (err) { showBanner(`Supabase lead save error: ${err.message}`, true); }
    }
  }

  // ---- Live Support & Chat History ----
  function renderChatSessionsList() {
    if (!chatSessionList) return;
    const filter = chatFilterEl ? chatFilterEl.value : "all";
    const list = chatSessionsState.filter(c => filter === "all" || c.status === filter);

    if (!list.length) {
      chatSessionList.innerHTML = `<p class="text-xs text-zinc-500 text-center py-8">No visitor chats yet.</p>`;
      return;
    }

    chatSessionList.innerHTML = list.map(c => {
      const act = c.id === activeSessionId;
      const needsReply = c.status === "waiting_support" || c.unreadAdmin > 0;
      const time = c.lastMessageAt ? new Date(c.lastMessageAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
      return `
        <button type="button" data-chat-sid="${esc(c.id)}"
          class="w-full text-left p-3 rounded-xl border transition ${act ? "border-amber-400 bg-amber-400/10" : "border-zinc-800 bg-black/50 hover:border-amber-400/50"}">
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold text-xs text-white truncate">${esc(c.visitorName || "Visitor")}</span>
            <span class="text-[10px] text-zinc-500 shrink-0">${esc(time)}</span>
          </div>
          <div class="text-[11px] text-amber-300 truncate mt-0.5">${esc(c.service || "General")} ${c.visitorCity ? "• " + esc(c.visitorCity) : ""}</div>
          <div class="flex items-center justify-between gap-2 mt-1">
            <span class="text-[11px] text-zinc-400 truncate">${esc(c.lastMessage || "Started chat")}</span>
            ${needsReply ? `<span class="px-1.5 py-0.5 rounded-full bg-emerald-500 text-black text-[10px] font-bold shrink-0">Reply</span>` : ""}
          </div>
        </button>`;
    }).join("");

    chatSessionList.querySelectorAll("[data-chat-sid]").forEach(btn => {
      btn.addEventListener("click", () => renderActiveChatThread(btn.getAttribute("data-chat-sid")));
    });
  }

  async function renderActiveChatThread(sessionId) {
    activeSessionId = sessionId;
    renderChatSessionsList();
    const s = chatSessionsState.find(x => x.id === sessionId);
    if (!s) return;

    if (activeChatName) activeChatName.textContent = s.visitorName || "Website Visitor";
    if (activeChatMeta) {
      activeChatMeta.textContent = [s.visitorPhone, s.visitorEmail, s.visitorCompany, s.service, s.visitorCity]
        .filter(Boolean).join(" • ") || "Visitor details pending inside chat";
    }
    if (activeChatControls) activeChatControls.classList.remove("hidden");
    if (replyInput) {
      replyInput.disabled = false;
      replyInput.placeholder = `Reply live to ${s.visitorName || "visitor"}...`;
    }
    if (replySendBtn) replySendBtn.disabled = false;

    let msgs = bridge ? bridge.getChatMessages(sessionId) : [];
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloudMsgs = await sb.fetchChatMessagesAdmin(sessionId);
        if (cloudMsgs && cloudMsgs.length) msgs = cloudMsgs;
        if (s.unreadAdmin > 0) {
          s.unreadAdmin = 0;
          await sb.updateChatSessionAdmin(sessionId, { unread_admin: 0 });
        }
      } catch (_) {}
    }

    if (chatHistoryBox) {
      chatHistoryBox.innerHTML = msgs.map(m => {
        const cls = m.sender === "visitor"
          ? "self-start bg-zinc-800 text-zinc-100 border border-zinc-700"
          : m.sender === "support"
            ? "self-end bg-emerald-500/20 text-emerald-100 border border-emerald-400/50"
            : "self-start bg-amber-400/10 text-amber-200 border gold-border";
        const who = m.sender === "support" ? (m.senderName || "Support Team") : m.sender === "visitor" ? (s.visitorName || "Visitor") : "Assistant";
        const clock = m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
        return `<div class="max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm ${cls}">
          <div class="text-[10px] opacity-75 font-semibold mb-0.5">${esc(who)} • ${esc(clock)}</div>
          <div>${esc(m.message)}</div>
        </div>`;
      }).join("");
      chatHistoryBox.scrollTop = chatHistoryBox.scrollHeight;
    }
  }

  // ---- Blog Manager ----
  function renderBlogsTable() {
    if (!blogsTbody) return;
    const q = (blogSearchEl ? blogSearchEl.value : "").trim().toLowerCase();
    const st = blogStatusFilterEl ? blogStatusFilterEl.value : "all";
    const list = blogsState.filter(b => {
      const stOk = st === "all" || b.status === st;
      const txtOk = !q || b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.slug.toLowerCase().includes(q);
      return stOk && txtOk;
    });

    blogsTbody.innerHTML = list.map(b => `
      <tr class="hover:bg-black/40 transition">
        <td class="py-3 px-3 whitespace-nowrap">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${b.status === "published" ? "bg-emerald-500/15 text-emerald-300" : "bg-zinc-700 text-zinc-300"}">${esc(b.status)}</span>
          <div class="text-[11px] text-zinc-500 mt-1">${esc(b.date)}</div>
        </td>
        <td class="py-3 px-3">
          <a href="blog/${esc(b.slug)}/" target="_blank" class="font-semibold text-white hover:text-amber-300">${esc(b.title)}</a>
          <div class="text-[11px] text-zinc-500 font-mono">/asset/blog/${esc(b.slug)}/</div>
        </td>
        <td class="py-3 px-3 text-amber-300 text-xs">${esc(b.category)}</td>
        <td class="py-3 px-3 text-zinc-400 text-xs">${esc(b.author)}</td>
        <td class="py-3 px-3 text-right whitespace-nowrap space-x-1.5">
          <button type="button" data-crm-blog-toggle="${esc(b.id)}" class="px-2.5 py-1 rounded-lg border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">${b.status === "published" ? "Unpublish" : "Publish"}</button>
          <a href="workbench.html" class="px-2.5 py-1 rounded-lg border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400">Edit ↗</a>
        </td>
      </tr>`).join("");

    blogsTbody.querySelectorAll("[data-crm-blog-toggle]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-crm-blog-toggle");
        let changed = null;
        blogsState = blogsState.map(b => {
          if (b.id !== id) return b;
          changed = { ...b, status: b.status === "published" ? "draft" : "published", updatedDate: new Date().toISOString().slice(0, 10) };
          return changed;
        });
        if (isSupabaseMode() && supabaseAuthed && changed) {
          try { await sb.upsertPost(changed, null); } catch (e) { showBanner(e.message, true); return; }
        }
        try { localStorage.setItem("m4m_blog_posts_v1", JSON.stringify(blogsState)); } catch (_) {}
        renderKpis();
        renderBlogsTable();
        showBanner("Blog status updated! Trigger Live Rebuild to publish static HTML.");
      });
    });
  }

  // ---- Chatbot Settings, Q&A & Articles Training ----
  function renderChatMacrosBar() {
    if (!chatMacrosBar) return;
    if (!macrosState.length) {
      chatMacrosBar.innerHTML = "";
      return;
    }
    chatMacrosBar.innerHTML = `<span class="text-[10px] uppercase tracking-wider text-zinc-500 mr-1">Pre-Replies:</span>` +
      macrosState.map(m => `
        <button type="button" data-chat-macro="${esc(m.id)}" title="${esc(m.text)}"
          class="px-2.5 py-1 rounded-full border gold-border bg-black/60 text-amber-300 text-[11px] hover:bg-amber-400 hover:text-black transition">
          ${esc(m.label)}
        </button>
      `).join("");

    chatMacrosBar.querySelectorAll("[data-chat-macro]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = macrosState.find(m => m.id === btn.getAttribute("data-chat-macro"));
        if (!item || !replyInput || replyInput.disabled) return;
        replyInput.value = item.text;
        replyInput.focus();
      });
    });
  }

  async function persistChatbotKnowledge(key, data) {
    if (bridge) {
      if (key === "config") bridge.saveChatbotConfig(data);
      else if (key === "qa") bridge.saveChatbotQa(data);
      else if (key === "articles") bridge.saveChatbotArticles(data);
      else if (key === "macros" && typeof bridge.saveSupportMacros === "function") bridge.saveSupportMacros(data);
    }
    if (isSupabaseMode() && supabaseAuthed && typeof sb.upsertChatbotKnowledgeAdmin === "function") {
      try {
        await sb.upsertChatbotKnowledgeAdmin(key, data);
      } catch (err) {
        showBanner(`Saved locally, Supabase sync note: ${err.message}`, true);
      }
    }
  }

  function renderChatbotTrainingUi() {
    const pubBlogsCount = blogsState.filter(b => b.status !== "draft").length;
    if (indexedBlogsCount) indexedBlogsCount.textContent = String(pubBlogsCount);
    if (blogsAutoCount) blogsAutoCount.textContent = String(pubBlogsCount);

    if (botNameInput && document.activeElement !== botNameInput) botNameInput.value = botConfigState.botName || "Anuj";
    if (botRoleInput && document.activeElement !== botRoleInput) botRoleInput.value = botConfigState.botRole || "Event & Branding Specialist";
    if (botAvatarInput && document.activeElement !== botAvatarInput) botAvatarInput.value = botConfigState.avatarPath || "img/chatbots.webp";
    if (botAvatarPreview) botAvatarPreview.src = botConfigState.avatarPath || "img/chatbots.webp";
    if (botWelcomeEn && document.activeElement !== botWelcomeEn) botWelcomeEn.value = botConfigState.welcomeEn || "";
    if (botWelcomeHi && document.activeElement !== botWelcomeHi) botWelcomeHi.value = botConfigState.welcomeHi || "";
    if (botReadBlogsChk) botReadBlogsChk.checked = botConfigState.readBlogs !== false;
    if (botAutoHinglishChk) botAutoHinglishChk.checked = botConfigState.autoHinglish !== false;

    if (qaCountEl) qaCountEl.textContent = String(qaState.length);
    if (qaTbody) {
      if (!qaState.length) {
        qaTbody.innerHTML = `<tr><td colspan="4" class="py-6 text-center text-zinc-500">No custom Q&amp;As trained yet. Add one above or import an Excel/CSV file.</td></tr>`;
      } else {
        qaTbody.innerHTML = qaState.map(q => `
          <tr class="hover:bg-black/40">
            <td class="py-2.5 px-3">
              <div class="font-semibold text-white">${esc(q.question)}</div>
              <div class="text-[11px] text-amber-300">${esc(q.category || "General")}</div>
              <div class="text-[10px] text-zinc-500">${esc(q.keywords || "")}</div>
            </td>
            <td class="py-2.5 px-3 text-zinc-300 max-w-xs">${esc(q.answerEn || "")}</td>
            <td class="py-2.5 px-3 text-zinc-400 max-w-xs">${esc(q.answerHi || "—")}</td>
            <td class="py-2.5 px-3 text-right whitespace-nowrap space-x-1.5">
              <button type="button" data-qa-edit="${esc(q.id)}" class="px-2 py-1 rounded border gold-border text-amber-300 hover:bg-amber-400 hover:text-black">Edit</button>
              <button type="button" data-qa-del="${esc(q.id)}" class="px-2 py-1 rounded border border-red-400/40 text-red-300 hover:bg-red-500/20">Del</button>
            </td>
          </tr>
        `).join("");

        qaTbody.querySelectorAll("[data-qa-edit]").forEach(btn => {
          btn.addEventListener("click", () => {
            const item = qaState.find(x => x.id === btn.getAttribute("data-qa-edit"));
            if (!item) return;
            if (qaEditId) qaEditId.value = item.id;
            if (qaQuestion) qaQuestion.value = item.question || "";
            if (qaKeywords) qaKeywords.value = item.keywords || "";
            if (qaCategory) qaCategory.value = item.category || "General";
            if (qaAnswerEn) qaAnswerEn.value = item.answerEn || "";
            if (qaAnswerHi) qaAnswerHi.value = item.answerHi || "";
            if (qaLink) qaLink.value = item.link || "";
            if (qaCancelEditBtn) qaCancelEditBtn.classList.remove("hidden");
            if (qaQuestion) qaQuestion.focus();
          });
        });

        qaTbody.querySelectorAll("[data-qa-del]").forEach(btn => {
          btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-qa-del");
            qaState = qaState.filter(x => x.id !== id);
            await persistChatbotKnowledge("qa", qaState);
            renderChatbotTrainingUi();
            showBanner("Q&A pair removed.");
          });
        });
      }
    }

    if (articlesCountEl) articlesCountEl.textContent = String(articlesState.length);
    if (articlesListEl) {
      if (!articlesState.length) {
        articlesListEl.innerHTML = `<div class="md:col-span-2 py-6 text-center text-zinc-500 text-xs">No custom training articles imported yet. Note: all ${pubBlogsCount} website blog posts are already readable by Anuj automatically!</div>`;
      } else {
        articlesListEl.innerHTML = articlesState.map(art => `
          <div class="p-3.5 rounded-xl bg-black/60 border border-zinc-800 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="font-semibold text-white text-xs">${esc(art.title)}</div>
                <div class="text-[10px] text-amber-300">${esc(art.keywords || "Knowledge Article")}</div>
              </div>
              <div class="flex gap-1.5 shrink-0">
                <button type="button" data-art-edit="${esc(art.id)}" class="px-2 py-0.5 rounded border gold-border text-[10px] text-amber-300">Edit</button>
                <button type="button" data-art-del="${esc(art.id)}" class="px-2 py-0.5 rounded border border-red-400/40 text-[10px] text-red-300">Del</button>
              </div>
            </div>
            <p class="text-[11px] text-zinc-400 line-clamp-3">${esc(art.content)}</p>
          </div>
        `).join("");

        articlesListEl.querySelectorAll("[data-art-edit]").forEach(btn => {
          btn.addEventListener("click", () => {
            const art = articlesState.find(x => x.id === btn.getAttribute("data-art-edit"));
            if (!art) return;
            if (articleEditId) articleEditId.value = art.id;
            if (articleTitle) articleTitle.value = art.title || "";
            if (articleKeywords) articleKeywords.value = art.keywords || "";
            if (articleUrl) articleUrl.value = art.url || "";
            if (articleContent) articleContent.value = art.content || "";
            if (articleCancelEditBtn) articleCancelEditBtn.classList.remove("hidden");
            if (articleTitle) articleTitle.focus();
          });
        });

        articlesListEl.querySelectorAll("[data-art-del]").forEach(btn => {
          btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-art-del");
            articlesState = articlesState.filter(x => x.id !== id);
            await persistChatbotKnowledge("articles", articlesState);
            renderChatbotTrainingUi();
            showBanner("Training article removed.");
          });
        });
      }
    }

    // Render Support Pre-Reply Macros
    if (macrosCountEl) macrosCountEl.textContent = String(macrosState.length);
    if (macrosListEl) {
      macrosListEl.innerHTML = macrosState.map(m => `
        <div class="p-3 rounded-xl bg-black/60 border border-zinc-800 flex items-start justify-between gap-2 text-xs">
          <div>
            <div class="font-semibold text-amber-300">${esc(m.label)}</div>
            <div class="text-[11px] text-zinc-400 mt-0.5">${esc(m.text)}</div>
          </div>
          <button type="button" data-macro-del="${esc(m.id)}" class="px-2 py-0.5 rounded border border-red-400/40 text-[10px] text-red-300 shrink-0">Del</button>
        </div>
      `).join("");

      macrosListEl.querySelectorAll("[data-macro-del]").forEach(btn => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-macro-del");
          macrosState = macrosState.filter(m => m.id !== id);
          await persistChatbotKnowledge("macros", macrosState);
          renderChatMacrosBar();
          renderChatbotTrainingUi();
          showBanner("Pre-reply template removed.");
        });
      });
    }
  }

  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    const clean = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"' && clean[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === "," || ch === "\t") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n") {
        row.push(cell.trim());
        if (row.some(c => c !== "")) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    row.push(cell.trim());
    if (row.some(c => c !== "")) rows.push(row);
    if (!rows.length) return [];
    const headers = rows[0].map(h => h.trim().toLowerCase());
    return rows.slice(1).map(cols => {
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = cols[idx] !== undefined ? cols[idx] : ""; });
      return obj;
    });
  }

  async function readSpreadsheetOrCsvFile(file) {
    const name = (file.name || "").toLowerCase();
    if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
      if (!window.XLSX) {
        throw new Error("Excel library still loading or offline. Try saving your sheet as .csv and importing.");
      }
      const buf = await file.arrayBuffer();
      const wb = window.XLSX.read(buf, { type: "array" });
      const firstSheet = wb.Sheets[wb.SheetNames[0]];
      const rawRows = window.XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
      return rawRows.map(r => {
        const norm = {};
        Object.keys(r).forEach(k => { norm[String(k).trim().toLowerCase()] = String(r[k] ?? "").trim(); });
        return norm;
      });
    }
    const text = await file.text();
    return parseCsvRows(text);
  }

  function pickCol(row, candidates) {
    for (const c of candidates) {
      for (const k of Object.keys(row)) {
        if (k === c || k.includes(c)) return String(row[k] || "").trim();
      }
    }
    return "";
  }

  // ---- Events & Handlers ----
  async function unlockCrm() {
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    if (logoutBtn) logoutBtn.classList.remove("hidden");
    refreshAuthUi();
    await loadAllData();
    clearInterval(syncTimer);
    syncTimer = setInterval(loadAllData, 5000);
  }

  async function lockCrm() {
    clearInterval(syncTimer);
    sessionStorage.removeItem(CRM_SESSION_KEY);
    if (isSupabaseMode() && sb) await sb.signOut();
    supabaseAuthed = false;
    dashboard.classList.add("hidden");
    loginSection.classList.remove("hidden");
    if (logoutBtn) logoutBtn.classList.add("hidden");
    refreshAuthUi();
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rawUser = (userInput ? userInput.value : "").trim();
      const p = passInput ? passInput.value : "";

      if (isSupabaseMode()) {
        try {
          await sb.signIn(rawUser, p);
          if (loginError) loginError.classList.add("hidden");
          supabaseAuthed = true;
          await unlockCrm();
        } catch (err) {
          if (loginError) {
            loginError.textContent = err.message || "Supabase login failed.";
            loginError.classList.remove("hidden");
          }
        }
        return;
      }

      const h = await sha256Hex(p);
      if (rawUser.toLowerCase() === CRM_USER && h === CRM_PASS_HASH) {
        if (loginError) loginError.classList.add("hidden");
        sessionStorage.setItem(CRM_SESSION_KEY, h);
        await unlockCrm();
      } else if (loginError) {
        loginError.textContent = "Invalid credentials. Please try again.";
        loginError.classList.remove("hidden");
      }
    });
  }

  if (logoutBtn) logoutBtn.addEventListener("click", lockCrm);

  if (sbSaveBtn) {
    sbSaveBtn.addEventListener("click", () => {
      try {
        sb.saveConfig(sbUrlEl.value, sbAnonEl.value);
        if (sbStatusEl) {
          sbStatusEl.textContent = "Supabase saved! Sign in above with your Supabase admin email.";
          sbStatusEl.classList.remove("hidden");
        }
        refreshAuthUi();
      } catch (err) {
        if (sbStatusEl) {
          sbStatusEl.textContent = err.message;
          sbStatusEl.classList.remove("hidden");
        }
      }
    });
  }

  if (sbClearBtn) {
    sbClearBtn.addEventListener("click", () => {
      if (sb) sb.clearConfig();
      if (sbStatusEl) {
        sbStatusEl.textContent = "Supabase disconnected; switched to local mode.";
        sbStatusEl.classList.remove("hidden");
      }
      refreshAuthUi();
    });
  }

  if (toggleOnlineBtn) {
    toggleOnlineBtn.addEventListener("click", async () => {
      const nextOnline = !supportStatusState.is_online;
      const name = (agentNameInput ? agentNameInput.value : "").trim() || "M4M Support Team";
      supportStatusState = { is_online: nextOnline, agent_name: name };
      if (bridge) bridge.setSupportStatusLocal(supportStatusState);
      if (isSupabaseMode() && supabaseAuthed) {
        try { await sb.setSupportStatus(nextOnline, name); } catch (err) { showBanner(err.message, true); }
      }
      renderSupportStatusBtn();
      showBanner(nextOnline ? "Live Support is now ONLINE on the website chatbot!" : "Live Support switched OFFLINE.");
    });
  }

  if (replyForm) {
    replyForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!activeSessionId || !replyInput) return;
      const text = replyInput.value.trim();
      if (!text) return;
      const agentName = (agentNameInput ? agentNameInput.value : "").trim() || "M4M Support Team";
      replyInput.value = "";

      const msg = {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sessionId: activeSessionId,
        sender: "support",
        senderName: agentName,
        message: text,
        createdAt: new Date().toISOString()
      };

      if (bridge) {
        const cur = bridge.getChatMessages(activeSessionId);
        bridge.saveChatMessages(activeSessionId, [...cur, msg]);
        const nextSessions = bridge.getChatSessions().map(s =>
          s.id === activeSessionId
            ? { ...s, status: "live_support", unreadAdmin: 0, lastMessage: text, lastMessageAt: msg.createdAt }
            : s
        );
        bridge.saveChatSessions(nextSessions);
      }

      if (isSupabaseMode() && supabaseAuthed) {
        try { await sb.sendSupportReply(activeSessionId, text, agentName); } catch (err) { showBanner(err.message, true); }
      }

      await loadAllData();
    });
  }

  if (markResolvedBtn) {
    markResolvedBtn.addEventListener("click", async () => {
      if (!activeSessionId) return;
      if (bridge) {
        const next = bridge.getChatSessions().map(s =>
          s.id === activeSessionId ? { ...s, status: "closed", unreadAdmin: 0 } : s
        );
        bridge.saveChatSessions(next);
      }
      if (isSupabaseMode() && supabaseAuthed) {
        try { await sb.updateChatSessionAdmin(activeSessionId, { status: "closed", unread_admin: 0 }); } catch (_) {}
      }
      await loadAllData();
      showBanner("Chat marked closed (full transcript retained in history).");
    });
  }

  if (refreshBtn) refreshBtn.addEventListener("click", loadAllData);
  [leadSearchEl, sourceFilterEl, statusFilterEl].forEach(el => el && el.addEventListener("input", renderLeadsTable));
  if (chatFilterEl) chatFilterEl.addEventListener("change", renderChatSessionsList);
  [blogSearchEl, blogStatusFilterEl].forEach(el => el && el.addEventListener("input", renderBlogsTable));

  if (addLeadBtn && addLeadModal) {
    addLeadBtn.addEventListener("click", () => { addLeadModal.classList.remove("hidden"); addLeadModal.classList.add("flex"); });
  }
  if (closeAddModalBtn && addLeadModal) {
    closeAddModalBtn.addEventListener("click", () => { addLeadModal.classList.add("hidden"); addLeadModal.classList.remove("flex"); });
  }
  if (addLeadForm) {
    addLeadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(addLeadForm);
      const data = Object.fromEntries(fd.entries());
      const lead = { ...data, source: "Manual", status: "New" };
      if (bridge) await bridge.recordLead(lead);
      if (isSupabaseMode() && supabaseAuthed) {
        try { await sb.upsertLead({ id: `lead-${Date.now()}`, ...lead }); } catch (_) {}
      }
      addLeadForm.reset();
      addLeadModal.classList.add("hidden");
      addLeadModal.classList.remove("flex");
      await loadAllData();
      showBanner("Manual lead added to CRM.");
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const headers = ["Date", "Source", "Status", "Name", "Phone", "Email", "Company", "Service", "City", "Notes"];
      const csvRows = [
        headers.join(","),
        ...leadsState.map(l => [
          l.createdAt || "", l.source || "", l.status || "", l.name || "", l.phone || "",
          l.email || "", l.company || "", l.service || "", l.city || "", l.notes || l.details || ""
        ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
      ];
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `M4M_CRM_Leads_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  if (rebuildBtn) {
    rebuildBtn.addEventListener("click", async () => {
      if (!(isSupabaseMode() && supabaseAuthed)) {
        showBanner("Connect Supabase Admin & deploy Edge Function first to trigger live GitHub rebuild.", true);
        return;
      }
      rebuildBtn.disabled = true;
      try {
        await sb.triggerRebuild();
        showBanner("GitHub Actions static rebuild dispatched! Live site will update in ~1 min.");
      } catch (err) {
        showBanner(err.message, true);
      } finally {
        rebuildBtn.disabled = false;
      }
    });
  }

  if (copySnippetBtn && snippetPre) {
    copySnippetBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(snippetPre.textContent);
        showBanner("Supabase public config snippet copied! Paste inside M4M_CONFIG in asset/js/script.js.");
      } catch (_) {}
    });
  }

  // ---- Chatbot Settings & Training Event Listeners ----
  if (botAvatarInput && botAvatarPreview) {
    botAvatarInput.addEventListener("input", () => {
      botAvatarPreview.src = botAvatarInput.value.trim() || "img/chatbots.webp";
    });
  }

  if (botConfigForm) {
    botConfigForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      botConfigState = {
        botName: (botNameInput ? botNameInput.value : "").trim() || "Anuj",
        botRole: (botRoleInput ? botRoleInput.value : "").trim() || "Event & Branding Specialist",
        avatarPath: (botAvatarInput ? botAvatarInput.value : "").trim() || "img/chatbots.webp",
        welcomeEn: (botWelcomeEn ? botWelcomeEn.value : "").trim(),
        welcomeHi: (botWelcomeHi ? botWelcomeHi.value : "").trim(),
        readBlogs: botReadBlogsChk ? botReadBlogsChk.checked : true,
        autoHinglish: botAutoHinglishChk ? botAutoHinglishChk.checked : true
      };
      await persistChatbotKnowledge("config", botConfigState);
      renderChatbotTrainingUi();
      showBanner("Chatbot identity & language settings saved!");
    });
  }

  if (botSimForm && window.M4MChatbotEngine) {
    botSimForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = (botSimInput ? botSimInput.value : "").trim();
      if (!q) return;
      if (botSimOutput) botSimOutput.textContent = "Thinking...";
      const res = await window.M4MChatbotEngine.generateReply(q, {
        previousMessages: [],
        visitorProfile: {},
        prevLang: "en"
      });
      if (botSimMeta) {
        botSimMeta.textContent = `Language: ${res.lang === "hi" ? "Hinglish" : "English"} • Source: ${res.sourceType} (${res.sourceTitle})`;
        botSimMeta.classList.remove("hidden");
      }
      if (botSimOutput) botSimOutput.textContent = res.reply;
    });
  }

  if (qaForm) {
    qaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = qaEditId ? qaEditId.value.trim() : "";
      const item = {
        id: editId || `qa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        question: (qaQuestion ? qaQuestion.value : "").trim(),
        keywords: (qaKeywords ? qaKeywords.value : "").trim(),
        category: (qaCategory ? qaCategory.value : "").trim() || "General",
        answerEn: (qaAnswerEn ? qaAnswerEn.value : "").trim(),
        answerHi: (qaAnswerHi ? qaAnswerHi.value : "").trim(),
        link: (qaLink ? qaLink.value : "").trim()
      };
      qaState = editId
        ? qaState.map(x => x.id === editId ? item : x)
        : [item, ...qaState];
      await persistChatbotKnowledge("qa", qaState);
      qaForm.reset();
      if (qaEditId) qaEditId.value = "";
      if (qaCategory) qaCategory.value = "General";
      if (qaCancelEditBtn) qaCancelEditBtn.classList.add("hidden");
      renderChatbotTrainingUi();
      showBanner("Q&A pair saved to Anuj chatbot knowledge!");
    });
  }

  if (qaCancelEditBtn) {
    qaCancelEditBtn.addEventListener("click", () => {
      if (qaForm) qaForm.reset();
      if (qaEditId) qaEditId.value = "";
      qaCancelEditBtn.classList.add("hidden");
    });
  }

  if (qaFileInput) {
    qaFileInput.addEventListener("change", async () => {
      const file = qaFileInput.files && qaFileInput.files[0];
      if (!file) return;
      try {
        const rows = await readSpreadsheetOrCsvFile(file);
        const imported = [];
        rows.forEach((r, idx) => {
          const question = pickCol(r, ["question", "query", "sawaal", "intent"]);
          const answerEn = pickCol(r, ["answer_en", "english", "answer"]);
          const answerHi = pickCol(r, ["answer_hi", "hinglish", "hindi"]);
          if (!question || (!answerEn && !answerHi)) return;
          imported.push({
            id: `qa-imp-${Date.now()}-${idx}`,
            question,
            keywords: pickCol(r, ["keywords", "tags", "keyword"]),
            category: pickCol(r, ["category", "topic"]) || "Imported",
            answerEn: answerEn || answerHi,
            answerHi,
            link: pickCol(r, ["link", "url", "slug"])
          });
        });
        if (!imported.length) {
          showBanner("No valid Q&A rows found. Use columns: Question, Keywords, Category, Answer_EN, Answer_HI, Link.", true);
        } else {
          qaState = [...imported, ...qaState];
          await persistChatbotKnowledge("qa", qaState);
          renderChatbotTrainingUi();
          showBanner(`Imported ${imported.length} Q&A pair(s) into Anuj chatbot!`);
        }
      } catch (err) {
        showBanner(err.message || "Could not parse Q&A file.", true);
      } finally {
        qaFileInput.value = "";
      }
    });
  }

  if (downloadQaTemplateBtn) {
    downloadQaTemplateBtn.addEventListener("click", () => {
      const sample = [
        ["Question", "Keywords", "Category", "Answer_EN", "Answer_HI", "Link"],
        [
          "What is the minimum lead time for exhibition stall fabrication?",
          "exhibition, stall, booth, timeline, days, lead time",
          "Exhibition",
          "For custom 3D wooden/octanorm exhibition stalls in Delhi NCR & pan-India, we recommend 10 to 15 days so 3D design, fabrication, and graphics print cleanly.",
          "Custom 3D exhibition stall fabrication ke liye 10 se 15 din ka time best rehta hai taaki 3D design, carpentry aur branding perfect finish ke saath tayyar ho sake.",
          "service.html"
        ],
        [
          "Do you organize RWA residential society carnivals in Gurugram?",
          "rwa, society, carnival, mela, gurugram, activation",
          "RWA Activities",
          "Yes! We run end-to-end RWA activations, festive melas, kids zones, stalls, and lead-capture engagements across premium Gurugram and NCR societies.",
          "Haan bilkul! Hum Gurugram aur Delhi NCR ki societies mein complete RWA carnivals, festive melas aur lead-generation activities execute karte hain.",
          "service.html"
        ]
      ];
      const csv = sample.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Anuj_Chatbot_QA_Template.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  if (exportQaCsvBtn) {
    exportQaCsvBtn.addEventListener("click", () => {
      const rows = [
        ["Question", "Keywords", "Category", "Answer_EN", "Answer_HI", "Link"],
        ...qaState.map(q => [q.question, q.keywords, q.category, q.answerEn, q.answerHi, q.link])
      ];
      const csv = rows.map(r => r.map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `M4M_Anuj_Trained_QA_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  if (articleForm) {
    articleForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = articleEditId ? articleEditId.value.trim() : "";
      const art = {
        id: editId || `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: (articleTitle ? articleTitle.value : "").trim(),
        keywords: (articleKeywords ? articleKeywords.value : "").trim(),
        url: (articleUrl ? articleUrl.value : "").trim(),
        content: (articleContent ? articleContent.value : "").trim()
      };
      articlesState = editId
        ? articlesState.map(x => x.id === editId ? art : x)
        : [art, ...articlesState];
      await persistChatbotKnowledge("articles", articlesState);
      articleForm.reset();
      if (articleEditId) articleEditId.value = "";
      if (articleCancelEditBtn) articleCancelEditBtn.classList.add("hidden");
      renderChatbotTrainingUi();
      showBanner("Training article saved! Anuj can now answer queries from it.");
    });
  }

  if (articleCancelEditBtn) {
    articleCancelEditBtn.addEventListener("click", () => {
      if (articleForm) articleForm.reset();
      if (articleEditId) articleEditId.value = "";
      articleCancelEditBtn.classList.add("hidden");
    });
  }

  if (articleFileInput) {
    articleFileInput.addEventListener("change", async () => {
      const file = articleFileInput.files && articleFileInput.files[0];
      if (!file) return;
      try {
        const fname = (file.name || "").toLowerCase();
        const imported = [];
        if (fname.endsWith(".txt") || fname.endsWith(".md")) {
          const text = (await file.text()).trim();
          const titleLine = text.split("\n")[0].replace(/^#+\s*/, "").trim() || file.name.replace(/\.(txt|md)$/i, "");
          imported.push({
            id: `art-imp-${Date.now()}`,
            title: titleLine,
            keywords: fname.replace(/\.(txt|md)$/i, "").replace(/[-_]+/g, ", "),
            url: "",
            content: text
          });
        } else {
          const rows = await readSpreadsheetOrCsvFile(file);
          rows.forEach((r, idx) => {
            const title = pickCol(r, ["title", "heading", "topic", "article"]);
            const content = pickCol(r, ["content", "body", "article_text", "text", "description"]);
            if (!title || !content) return;
            imported.push({
              id: `art-imp-${Date.now()}-${idx}`,
              title,
              keywords: pickCol(r, ["keywords", "tags", "category"]),
              url: pickCol(r, ["url", "link"]),
              content
            });
          });
        }
        if (!imported.length) {
          showBanner("No valid articles found. For Excel/CSV use Title & Content columns, or upload a .txt/.md file.", true);
        } else {
          articlesState = [...imported, ...articlesState];
          await persistChatbotKnowledge("articles", articlesState);
          renderChatbotTrainingUi();
          showBanner(`Imported ${imported.length} training article(s) into Anuj chatbot!`);
        }
      } catch (err) {
        showBanner(err.message || "Could not import article file.", true);
      } finally {
        articleFileInput.value = "";
      }
    });
  }

  if (resetQaDefaultsBtn && bridge && typeof bridge.resetChatbotQaDefaults === "function") {
    resetQaDefaultsBtn.addEventListener("click", async () => {
      if (!confirm("Restore default pre-built Media 4 Masscomm Q&As? This resets custom edits to defaults.")) return;
      qaState = bridge.resetChatbotQaDefaults();
      await persistChatbotKnowledge("qa", qaState);
      renderChatbotTrainingUi();
      showBanner(`Restored ${qaState.length} pre-built Q&A pairs!`);
    });
  }

  if (macroForm) {
    macroForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const label = (macroLabelInput ? macroLabelInput.value : "").trim();
      const text = (macroTextInput ? macroTextInput.value : "").trim();
      if (!label || !text) return;
      macrosState = [...macrosState, { id: `mac-${Date.now()}`, label, text }];
      await persistChatbotKnowledge("macros", macrosState);
      macroForm.reset();
      renderChatMacrosBar();
      renderChatbotTrainingUi();
      showBanner("Support pre-reply template added!");
    });
  }

  if (bridge) {
    bridge.subscribe(() => {
      if (!dashboard.classList.contains("hidden")) loadAllData();
    });
  }

  // Initial Auth Restore
  refreshAuthUi();
  (async () => {
    if (isSupabaseMode() && sb) {
      const sess = await sb.getSession();
      if (sess) {
        supabaseAuthed = true;
        await unlockCrm();
      }
    } else if (sessionStorage.getItem(CRM_SESSION_KEY) === CRM_PASS_HASH) {
      await unlockCrm();
    }
  })();
});

