// Media 4 Masscomm Private CRM Command Center
// Unifies: Customizable Zoho-style Analytics, Contacts, Leads Kanban/Table, Live Support Chat, Blogs & SEO Studio, and Anuj AI Training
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

  const CONTACTS_KEY = "m4m_crm_contacts_v1";
  const APPOINTMENTS_KEY = "m4m_crm_appointments_v1";
  const ANALYTICS_CFG_KEY = "m4m_crm_analytics_cfg_v1";
  const CUSTOM_METRICS_KEY = "m4m_crm_custom_metrics_v1";
  const QUALIFIED_LEAD_STAGES = new Set(["Qualified", "Proposal Sent", "Won"]);

  // Global & Auth DOM
  const loginForm = document.getElementById("crmLoginForm");
  const userInput = document.getElementById("crmUsername");
  const passInput = document.getElementById("crmPassword");
  const userLabel = document.getElementById("crmUserLabel");
  const loginError = document.getElementById("crmLoginError");
  const authNotice = document.getElementById("crmAuthNoticeBox");
  const logoutBtn = document.getElementById("crmLogoutBtn");
  const refreshBtn = document.getElementById("crmRefreshBtn");
  const mobileSidebarToggle = document.getElementById("crmMobileSidebarToggle");
  const sidebarEl = document.getElementById("crmSidebar");
  const activeModuleSubtitle = document.getElementById("crmActiveModuleSubtitle");

  const sbUrlEl = document.getElementById("crmSbUrl");
  const sbAnonEl = document.getElementById("crmSbAnonKey");
  const sbSaveBtn = document.getElementById("crmSbSaveBtn");
  const sbClearBtn = document.getElementById("crmSbClearBtn");
  const sbStatusEl = document.getElementById("crmSbStatus");

  const statusBanner = document.getElementById("crmStatusBanner");
  const agentNameInput = document.getElementById("crmAgentName");
  const toggleOnlineBtn = document.getElementById("crmToggleOnlineBtn");
  const waitingBadge = document.getElementById("crmWaitingBadge");
  const navBadgeLeads = document.getElementById("navBadgeLeads");
  const navBadgeContacts = document.getElementById("navBadgeContacts");
  const navBadgeAppointments = document.getElementById("navBadgeAppointments");
  const navBadgeBlogs = document.getElementById("navBadgeBlogs");

  // Analytics DOM
  const analyticsRangeEl = document.getElementById("crmAnalyticsRange");
  const toggleCustomizeAnalyticsBtn = document.getElementById("crmToggleCustomizeAnalyticsBtn");
  const analyticsCustomizePanel = document.getElementById("crmAnalyticsCustomizePanel");
  const resetAnalyticsLayoutBtn = document.getElementById("crmResetAnalyticsLayoutBtn");
  const analyticsWidgetToggles = document.getElementById("crmAnalyticsWidgetToggles");
  const analyticsWidgetsContainer = document.getElementById("crmAnalyticsWidgetsContainer");
  const openCustomMetricBtn = document.getElementById("crmOpenCustomMetricBtn");
  const customMetricModal = document.getElementById("crmCustomMetricModal");
  const closeCustomMetricBtn = document.getElementById("crmCloseCustomMetricBtn");
  const customMetricForm = document.getElementById("crmCustomMetricForm");

  // Leads DOM
  const leadSearchEl = document.getElementById("crmLeadSearch");
  const sourceFilterEl = document.getElementById("crmSourceFilter");
  const statusFilterEl = document.getElementById("crmStatusFilter");
  const leadsViewKanbanBtn = document.getElementById("crmLeadsViewKanbanBtn");
  const leadsViewTableBtn = document.getElementById("crmLeadsViewTableBtn");
  const leadsKanbanWrap = document.getElementById("crmLeadsKanbanWrap");
  const leadsTableWrap = document.getElementById("crmLeadsTableWrap");
  const leadsTbody = document.getElementById("crmLeadsTbody");
  const leadsEmpty = document.getElementById("crmLeadsEmpty");
  const addLeadBtn = document.getElementById("crmAddLeadBtn");
  const addLeadModal = document.getElementById("crmAddLeadModal");
  const closeAddModalBtn = document.getElementById("crmCloseAddModalBtn");
  const addLeadForm = document.getElementById("crmAddLeadForm");
  const exportCsvBtn = document.getElementById("crmExportCsvBtn");

  // Contacts DOM
  const contactSearchEl = document.getElementById("crmContactSearch");
  const contactCityFilterEl = document.getElementById("crmContactCityFilter");
  const contactsTbody = document.getElementById("crmContactsTbody");
  const contactsEmpty = document.getElementById("crmContactsEmpty");
  const addContactBtn = document.getElementById("crmAddContactBtn");
  const exportContactsBtn = document.getElementById("crmExportContactsBtn");
  const contactModal = document.getElementById("crmContactModal");
  const closeContactModalBtn = document.getElementById("crmCloseContactModalBtn");
  const contactModalHeading = document.getElementById("crmContactModalHeading");
  const contactForm = document.getElementById("crmContactForm");
  const contactEditId = document.getElementById("crmContactEditId");
  const contactNameInput = document.getElementById("crmContactName");
  const contactPhoneInput = document.getElementById("crmContactPhone");
  const contactEmailInput = document.getElementById("crmContactEmail");
  const contactCompanyInput = document.getElementById("crmContactCompany");
  const contactCityInput = document.getElementById("crmContactCity");
  const contactRoleInput = document.getElementById("crmContactRole");
  const contactTagsInput = document.getElementById("crmContactTags");
  const contactNotesInput = document.getElementById("crmContactNotes");

  // Appointments DOM
  const apptSearchEl = document.getElementById("crmApptSearch");
  const apptStatusFilterEl = document.getElementById("crmApptStatusFilter");
  const apptTimeFilterEl = document.getElementById("crmApptTimeFilter");
  const addApptBtn = document.getElementById("crmAddApptBtn");
  const apptSummaryStrip = document.getElementById("crmApptSummaryStrip");
  const apptGridEl = document.getElementById("crmApptGrid");
  const apptEmptyEl = document.getElementById("crmApptEmpty");
  const apptModal = document.getElementById("crmAppointmentModal");
  const apptModalHeading = document.getElementById("crmApptModalHeading");
  const closeApptModalBtn = document.getElementById("crmCloseApptModalBtn");
  const apptForm = document.getElementById("crmAppointmentForm");
  const apptEditId = document.getElementById("crmApptEditId");
  const apptLeadId = document.getElementById("crmApptLeadId");
  const apptLinkSelect = document.getElementById("crmApptLinkSelect");
  const apptTitleInput = document.getElementById("crmApptTitle");
  const apptTypeInput = document.getElementById("crmApptType");
  const apptClientNameInput = document.getElementById("crmApptClientName");
  const apptCompanyInput = document.getElementById("crmApptCompany");
  const apptPhoneInput = document.getElementById("crmApptPhone");
  const apptEmailInput = document.getElementById("crmApptEmail");
  const apptDateInput = document.getElementById("crmApptDate");
  const apptTimeInput = document.getElementById("crmApptTime");
  const apptStatusInput = document.getElementById("crmApptStatus");
  const apptAssigneeInput = document.getElementById("crmApptAssignee");
  const apptLocationInput = document.getElementById("crmApptLocation");
  const apptNotesInput = document.getElementById("crmApptNotes");

  // Live Chat DOM
  const chatFilterEl = document.getElementById("crmChatFilter");
  const chatSessionList = document.getElementById("crmChatSessionList");
  const activeChatName = document.getElementById("crmActiveChatName");
  const activeChatMeta = document.getElementById("crmActiveChatMeta");
  const activeChatControls = document.getElementById("crmActiveChatControls");
  const markResolvedBtn = document.getElementById("crmMarkResolvedBtn");
  const chatHistoryBox = document.getElementById("crmChatHistoryBox");
  const chatMacrosBar = document.getElementById("crmChatMacrosBar");
  const replyForm = document.getElementById("crmReplyForm");
  const replyInput = document.getElementById("crmReplyInput");
  const replySendBtn = document.getElementById("crmReplySendBtn");

  // Blogs & SEO Studio DOM (Merged Workbench)
  const blogSearchEl = document.getElementById("crmBlogSearch");
  const blogStatusFilterEl = document.getElementById("crmBlogStatusFilter");
  const blogsTbody = document.getElementById("crmBlogsTbody");
  const blogsTotalLabel = document.getElementById("crmBlogsTotalLabel");
  const rebuildBtn = document.getElementById("crmRebuildBtn");
  const toggleBlogEditorBtn = document.getElementById("crmToggleBlogEditorBtn");
  const closeBlogEditorBtn = document.getElementById("crmCloseBlogEditorBtn");
  const blogComposerBox = document.getElementById("crmBlogComposerBox");
  const wbPackageSummary = document.getElementById("wbPackageSummary");
  const wbPostForm = document.getElementById("wbPostForm");
  const wbEditId = document.getElementById("wbEditId");
  const wbOriginalSlug = document.getElementById("wbOriginalSlug");
  const wbFormHeading = document.getElementById("wbFormHeading");
  const wbResetFormBtn = document.getElementById("wbResetFormBtn");
  const wbTitle = document.getElementById("wbTitle");
  const wbSlug = document.getElementById("wbSlug");
  const wbSlugStatus = document.getElementById("wbSlugStatus");
  const wbUrlPreview = document.getElementById("wbUrlPreview");
  const wbCategory = document.getElementById("wbCategory");
  const wbStatus = document.getElementById("wbStatus");
  const wbAuthor = document.getElementById("wbAuthor");
  const wbDate = document.getElementById("wbDate");
  const wbUpdatedDate = document.getElementById("wbUpdatedDate");
  const wbReadTime = document.getElementById("wbReadTime");
  const wbCover = document.getElementById("wbCover");
  const wbCoverPreset = document.getElementById("wbCoverPreset");
  const wbCoverUpload = document.getElementById("wbCoverUpload");
  const wbCoverAlt = document.getElementById("wbCoverAlt");
  const wbExcerpt = document.getElementById("wbExcerpt");
  const wbAutoSeoBtn = document.getElementById("wbAutoSeoBtn");
  const wbSeoTitle = document.getElementById("wbSeoTitle");
  const wbSeoTitleCount = document.getElementById("wbSeoTitleCount");
  const wbSeoDesc = document.getElementById("wbSeoDesc");
  const wbSeoDescCount = document.getElementById("wbSeoDescCount");
  const wbFocusKeyword = document.getElementById("wbFocusKeyword");
  const wbSecondaryKeywords = document.getElementById("wbSecondaryKeywords");
  const wbCanonicalUrl = document.getElementById("wbCanonicalUrl");
  const wbRobots = document.getElementById("wbRobots");
  const wbOgTitle = document.getElementById("wbOgTitle");
  const wbOgDesc = document.getElementById("wbOgDesc");
  const wbOgImage = document.getElementById("wbOgImage");
  const wbContent = document.getElementById("wbContent");
  const wbToggleSplitPreviewBtn = document.getElementById("wbToggleSplitPreviewBtn");
  const wbLivePreviewBtn = document.getElementById("wbLivePreviewBtn");
  const wbSplitPreviewBox = document.getElementById("wbSplitPreviewBox");
  const wbSplitPreviewContent = document.getElementById("wbSplitPreviewContent");
  const wbSaveDraftBtn = document.getElementById("wbSaveDraftBtn");
  const wbSavePostBtn = document.getElementById("wbSavePostBtn");
  const wbDownloadZipBtn = document.getElementById("wbDownloadZipBtn");
  const wbDownloadDataBtn = document.getElementById("wbDownloadDataBtn");
  const wbCopyDataBtn = document.getElementById("wbCopyDataBtn");
  const wbGhRepo = document.getElementById("wbGhRepo");
  const wbGhBranch = document.getElementById("wbGhBranch");
  const wbGhToken = document.getElementById("wbGhToken");
  const wbPushGithubBtn = document.getElementById("wbPushGithubBtn");
  const wbGhStatus = document.getElementById("wbGhStatus");
  const wbSeedSupabaseBtn = document.getElementById("wbSeedSupabaseBtn");
  const wbResetDefaultsBtn = document.getElementById("wbResetDefaultsBtn");

  // Chatbot DOM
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
  const resetQaDefaultsBtn = document.getElementById("crmResetQaDefaultsBtn");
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
  const macrosCountEl = document.getElementById("crmMacrosCount");
  const macroForm = document.getElementById("crmMacroForm");
  const macroLabelInput = document.getElementById("crmMacroLabel");
  const macroTextInput = document.getElementById("crmMacroText");
  const macrosListEl = document.getElementById("crmMacrosList");

  const publicSnippetBox = document.getElementById("crmPublicSnippetBox");
  const snippetPre = document.getElementById("crmSnippetPre");
  const copySnippetBtn = document.getElementById("crmCopySnippetBtn");

  // State
  let supabaseAuthed = false;
  let leadsState = [];
  let manualContactsState = [];
  let appointmentsState = [];
  let chatSessionsState = [];
  let activeSessionId = "";
  let blogsState = [];
  let qaState = [];
  let articlesState = [];
  let macrosState = [];
  let botConfigState = {};
  let supportStatusState = { is_online: false, agent_name: "M4M Support Team" };
  let leadsViewMode = "kanban"; // Zoho-style default Kanban or Table
  let leadTrendGranularity = "daily"; // "daily" | "monthly" | "yearly"
  let slugManuallyEdited = false;
  let canonicalManuallyEdited = false;
  let syncTimer = null;

  const DEFAULT_ANALYTICS_WIDGETS = [
    { id: "kpis", label: "Executive KPI Strip", visible: true },
    { id: "customMetrics", label: "Custom KPI Cards", visible: true },
    { id: "leadTrendChart", label: "Lead Volume Graph (Daily / Monthly / Yearly)", visible: true },
    { id: "leadQualificationChart", label: "Lead Qualification Graph", visible: true },
    { id: "funnel", label: "Lead Pipeline Funnel", visible: true },
    { id: "sources", label: "Leads by Source", visible: true },
    { id: "services", label: "Leads by Service Vertical", visible: true },
    { id: "cities", label: "Top Cities & Markets", visible: true },
    { id: "timeline", label: "Recent Activity Timeline", visible: true },
    { id: "contentBot", label: "Blogs & Anuj AI Summary", visible: true }
  ];

  const isSupabaseMode = () => Boolean(sb && sb.isConfigured());
  const todayIso = () => new Date().toISOString().slice(0, 10);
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
    setTimeout(() => statusBanner.classList.add("hidden"), 5500);
  };

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJsonStorage(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getAnalyticsLayout() {
    const saved = loadJsonStorage(ANALYTICS_CFG_KEY, null);
    if (!Array.isArray(saved) || !saved.length) return DEFAULT_ANALYTICS_WIDGETS.map(w => ({ ...w }));
    const savedIds = new Set(saved.map(w => w.id));
    const missing = DEFAULT_ANALYTICS_WIDGETS.filter(w => !savedIds.has(w.id)).map(w => ({ ...w }));
    return [...saved, ...missing];
  }

  function getCustomMetrics() {
    const arr = loadJsonStorage(CUSTOM_METRICS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function getAllBlogPostsSafe() {
    if (typeof window.getAllBlogPosts === "function") return window.getAllBlogPosts();
    const fallback = Array.isArray(window.M4M_DEFAULT_BLOGS) ? window.M4M_DEFAULT_BLOGS : [];
    const saved = loadJsonStorage("m4m_blog_posts_v1", null);
    const list = Array.isArray(saved) && saved.length ? saved : fallback;
    return engine ? list.map(engine.normalizePost) : list;
  }

  function saveBlogsSafe(list) {
    if (typeof window.saveBlogsToStorage === "function") window.saveBlogsToStorage(list);
    else saveJsonStorage("m4m_blog_posts_v1", list);
  }

  function getRedirectsSafe() {
    if (typeof window.getBlogRedirects === "function") return window.getBlogRedirects();
    const arr = loadJsonStorage("m4m_blog_redirects_v1", []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveRedirectsSafe(list) {
    if (typeof window.saveBlogRedirects === "function") window.saveBlogRedirects(list);
    else saveJsonStorage("m4m_blog_redirects_v1", list);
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
        : "<strong>Local Mode Notice:</strong> Without Supabase connected, CRM syncs leads, contacts, chats &amp; blogs in local browser storage. Connect Supabase below for multi-device cloud sync.";
    }
    if (publicSnippetBox && snippetPre && active && supabaseAuthed && cfg) {
      publicSnippetBox.classList.remove("hidden");
      snippetPre.textContent = `supabasePublic: {\n  url: "${cfg.url}",\n  anonKey: "${cfg.anonKey}"\n},`;
    } else if (publicSnippetBox) {
      publicSnippetBox.classList.add("hidden");
    }
  }

  // ---- Zoho-Style Left Sidebar Navigation ----
  const tabBtns = document.querySelectorAll(".crm-tab-btn");
  const tabPanels = document.querySelectorAll(".crm-tab-panel");
  const MODULE_SUBTITLES = {
    analytics: "Customizable Analytics, Lead Graphs & KPIs",
    leads: "Leads Pipeline — Kanban & Table Views",
    contacts: "Qualified Contacts & Client Directory",
    appointments: "Appointments, Site Recce & Client Schedule",
    chat: "Live Visitor Support & Saved Chat Transcripts",
    blogs: "Blogs & SEO Publishing Studio (Static HTML + Sitemap + GitHub)",
    chatbot: "Anuj AI Identity, Q&A Excel/CSV Training & Support Macros"
  };

  function switchTab(name) {
    tabBtns.forEach(btn => {
      const act = btn.getAttribute("data-crm-tab") === name;
      btn.className = act
        ? "crm-tab-btn w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs sm:text-sm text-left transition"
        : "crm-tab-btn w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-transparent text-zinc-300 hover:border-amber-400/30 hover:bg-zinc-900 font-medium text-xs sm:text-sm text-left transition";
    });
    tabPanels.forEach(p => p.classList.add("hidden"));
    const targetMap = {
      analytics: "crmTabAnalytics",
      leads: "crmTabLeads",
      contacts: "crmTabContacts",
      appointments: "crmTabAppointments",
      chat: "crmTabChat",
      blogs: "crmTabBlogs",
      chatbot: "crmTabChatbot"
    };
    const el = document.getElementById(targetMap[name] || "crmTabAnalytics");
    if (el) el.classList.remove("hidden");
    if (activeModuleSubtitle) activeModuleSubtitle.textContent = MODULE_SUBTITLES[name] || MODULE_SUBTITLES.analytics;
    // Close mobile sidebar after selection
    if (sidebarEl && window.innerWidth < 1024) {
      sidebarEl.classList.add("hidden");
    }
  }
  tabBtns.forEach(btn => btn.addEventListener("click", () => switchTab(btn.getAttribute("data-crm-tab"))));

  if (mobileSidebarToggle && sidebarEl) {
    mobileSidebarToggle.addEventListener("click", () => {
      sidebarEl.classList.toggle("hidden");
    });
  }

  // ---- Contacts Aggregation (Manual Contacts + Qualified Leads ONLY) ----
  function getMergedContacts() {
    const map = new Map();
    const normalizePhone = (p) => String(p || "").replace(/\D/g, "").slice(-10);
    const makeKey = (item) => {
      const em = String(item.email || "").trim().toLowerCase();
      if (em) return `em:${em}`;
      const ph = normalizePhone(item.phone);
      if (ph && ph.length >= 7) return `ph:${ph}`;
      return `nm:${String(item.name || "visitor").trim().toLowerCase()}`;
    };

    const ensureEntry = (item, defaults) => {
      const k = makeKey(item);
      if (!map.has(k)) {
        map.set(k, {
          id: item.id || `ct-${k.replace(/[^a-z0-9]/gi, "_")}`,
          name: item.name || "Website Visitor",
          phone: item.phone || "",
          email: item.email || "",
          company: item.company || "",
          city: item.city || "",
          role: item.role || "",
          tags: item.tags || "",
          stage: item.status || defaults.stage || "",
          source: item.source || defaults.source || "CRM",
          notes: item.notes || "",
          leadCount: 0,
          chatCount: 0,
          isManual: Boolean(defaults.isManual),
          updatedAt: item.updatedAt || item.createdAt || ""
        });
      }
      const cur = map.get(k);
      if (item.name && (cur.name === "Website Visitor" || defaults.isManual)) cur.name = item.name;
      if (!cur.phone && item.phone) cur.phone = item.phone;
      if (!cur.email && item.email) cur.email = item.email;
      if (!cur.company && item.company) cur.company = item.company;
      if (!cur.city && item.city) cur.city = item.city;
      if (item.role) cur.role = item.role;
      if (item.tags) cur.tags = item.tags;
      if (item.status && !cur.stage) cur.stage = item.status;
      if (item.notes && (!cur.notes || defaults.isManual)) cur.notes = item.notes;
      return cur;
    };

    manualContactsState.forEach(c => ensureEntry(c, { isManual: true, source: c.source || "Manual" }));

    // Only QUALIFIED leads ("Qualified", "Proposal Sent", "Won") automatically move into Contacts
    leadsState.forEach(l => {
      if (!QUALIFIED_LEAD_STAGES.has(l.status || "New")) return;
      if (!l.name && !l.phone && !l.email) return;
      const entry = ensureEntry(l, { isManual: false, source: l.source || "Lead", stage: l.status });
      entry.leadCount++;
    });

    // Attach chat counts only to existing Qualified or Manual contacts (do not auto-create Contacts from unqualified chats)
    chatSessionsState.forEach(s => {
      const k = makeKey({ name: s.visitorName, phone: s.visitorPhone, email: s.visitorEmail });
      if (map.has(k)) {
        map.get(k).chatCount++;
      }
    });

    return Array.from(map.values()).sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  }

  // ---- Data Sync ----
  async function loadAllData() {
    if (isSupabaseMode() && supabaseAuthed) {
      try { supportStatusState = await sb.getSupportStatusAdmin(); } catch (_) {}
    } else if (bridge) {
      supportStatusState = bridge.getSupportStatusLocal();
    }
    renderSupportStatusBtn();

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

    const localManualContacts = loadJsonStorage(CONTACTS_KEY, []);
    if (isSupabaseMode() && supabaseAuthed && typeof sb.fetchContacts === "function") {
      try {
        const cloudContacts = await sb.fetchContacts();
        const byId = new Map(cloudContacts.map(c => [c.id, c]));
        localManualContacts.forEach(c => { if (!byId.has(c.id)) byId.set(c.id, c); });
        manualContactsState = Array.from(byId.values());
      } catch (_) {
        manualContactsState = Array.isArray(localManualContacts) ? localManualContacts : [];
      }
    } else {
      manualContactsState = Array.isArray(localManualContacts) ? localManualContacts : [];
    }

    const localAppts = loadJsonStorage(APPOINTMENTS_KEY, []);
    if (isSupabaseMode() && supabaseAuthed && typeof sb.fetchAppointments === "function") {
      try {
        const cloudAppts = await sb.fetchAppointments();
        const byId = new Map(cloudAppts.map(a => [a.id, a]));
        localAppts.forEach(a => { if (!byId.has(a.id)) byId.set(a.id, a); });
        appointmentsState = Array.from(byId.values()).sort((a, b) => `${a.date || ""}T${a.time || ""}`.localeCompare(`${b.date || ""}T${b.time || ""}`));
      } catch (_) {
        appointmentsState = Array.isArray(localAppts) ? localAppts : [];
      }
    } else {
      appointmentsState = Array.isArray(localAppts) ? localAppts : [];
    }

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

    let posts = getAllBlogPostsSafe();
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloud = await sb.fetchAll();
        if (Array.isArray(cloud.posts) && cloud.posts.length) {
          posts = cloud.posts.map(p => (engine ? engine.normalizePost(p) : p));
          saveBlogsSafe(posts);
        }
      } catch (_) {}
    }
    blogsState = posts;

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

    updateSidebarBadges();
    renderAnalyticsDashboard();
    renderLeadsView();
    renderContactsTable();
    renderAppointmentsView();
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
      ? "w-full py-2 px-2.5 rounded-xl border border-emerald-400 bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold transition text-center"
      : "w-full py-2 px-2.5 rounded-xl border border-zinc-600 bg-black text-zinc-300 text-[11px] font-semibold hover:border-amber-400 transition text-center";
    toggleOnlineBtn.textContent = on ? "🟢 Support Online (Live ON)" : "⚫ Support Offline (Go Live)";
  }

  function updateSidebarBadges() {
    const waitingCount = chatSessionsState.filter(c => c.status === "waiting_support" || c.unreadAdmin > 0).length;
    if (navBadgeLeads) navBadgeLeads.textContent = String(leadsState.length);
    if (navBadgeContacts) navBadgeContacts.textContent = String(getMergedContacts().length);
    if (navBadgeAppointments) navBadgeAppointments.textContent = String(appointmentsState.length);
    if (navBadgeBlogs) navBadgeBlogs.textContent = String(blogsState.filter(b => b.status !== "draft").length);
    if (waitingBadge) {
      waitingBadge.textContent = String(waitingCount);
      waitingBadge.classList.toggle("hidden", waitingCount === 0);
    }
  }

  // ==================== ANALYTICS PANEL (ZOHO-STYLE CUSTOMIZABLE) ====================
  function filterByRange(items, dateField, rangeKey) {
    if (rangeKey === "all") return items;
    const now = Date.now();
    const days = rangeKey === "today" ? 1 : rangeKey === "7d" ? 7 : 30;
    const cutoff = now - days * 86400000;
    return items.filter(it => {
      const ts = new Date(it[dateField] || 0).getTime();
      return !isNaN(ts) && ts >= cutoff;
    });
  }

  function renderAnalyticsCustomizeToggles() {
    if (!analyticsWidgetToggles) return;
    const layout = getAnalyticsLayout();
    analyticsWidgetToggles.innerHTML = layout.map((w, idx) => `
      <div class="p-2.5 rounded-xl bg-black/60 border border-zinc-800 flex items-center justify-between gap-2 text-xs">
        <label class="inline-flex items-center gap-2 cursor-pointer text-zinc-200 truncate">
          <input type="checkbox" data-an-toggle="${esc(w.id)}" ${w.visible ? "checked" : ""} class="accent-amber-400" />
          <span class="truncate">${esc(w.label)}</span>
        </label>
        <div class="flex gap-1 shrink-0">
          <button type="button" data-an-move="${idx}:-1" ${idx === 0 ? "disabled" : ""} class="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-[10px] text-amber-300 disabled:opacity-30">↑</button>
          <button type="button" data-an-move="${idx}:1" ${idx === layout.length - 1 ? "disabled" : ""} class="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-[10px] text-amber-300 disabled:opacity-30">↓</button>
        </div>
      </div>
    `).join("");

    analyticsWidgetToggles.querySelectorAll("[data-an-toggle]").forEach(chk => {
      chk.addEventListener("change", () => {
        const id = chk.getAttribute("data-an-toggle");
        const next = getAnalyticsLayout().map(w => w.id === id ? { ...w, visible: chk.checked } : w);
        saveJsonStorage(ANALYTICS_CFG_KEY, next);
        renderAnalyticsDashboard();
      });
    });

    analyticsWidgetToggles.querySelectorAll("[data-an-move]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [idxStr, dirStr] = btn.getAttribute("data-an-move").split(":");
        const idx = Number(idxStr);
        const target = idx + Number(dirStr);
        const next = getAnalyticsLayout();
        if (target < 0 || target >= next.length) return;
        const [moved] = next.splice(idx, 1);
        next.splice(target, 0, moved);
        saveJsonStorage(ANALYTICS_CFG_KEY, next);
        renderAnalyticsCustomizeToggles();
        renderAnalyticsDashboard();
      });
    });
  }

  function renderBarListHtml(entries, total, barGradient = "from-amber-300 to-amber-600") {
    if (!entries.length) return `<p class="text-xs text-zinc-500 py-4 text-center">No data recorded in this period.</p>`;
    const denom = Math.max(total, 1);
    return entries.map(([label, count]) => {
      const pct = Math.round((count / denom) * 100);
      return `
        <div class="space-y-1">
          <div class="flex justify-between text-xs">
            <span class="text-zinc-200 font-medium truncate">${esc(label || "Unspecified")}</span>
            <span class="text-amber-300 font-semibold shrink-0">${count} (${pct}%)</span>
          </div>
          <div class="h-2 rounded-full bg-black/80 border border-zinc-800 overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r ${barGradient}" style="width:${Math.max(pct, 3)}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function buildLeadTrendBuckets(allLeads, granularity) {
    const now = new Date();
    const buckets = [];
    const bucketMap = new Map();

    if (granularity === "yearly") {
      const years = new Set();
      for (let i = 4; i >= 0; i--) years.add(now.getFullYear() - i);
      allLeads.forEach(l => {
        const dt = new Date(l.createdAt || l.updatedAt || "");
        if (!isNaN(dt.getTime())) years.add(dt.getFullYear());
      });
      Array.from(years).sort((a, b) => a - b).slice(-7).forEach(yr => {
        const key = String(yr);
        const obj = { key, label: key, total: 0, qualified: 0 };
        buckets.push(obj);
        bucketMap.set(key, obj);
      });
      allLeads.forEach(l => {
        const dt = new Date(l.createdAt || l.updatedAt || Date.now());
        if (isNaN(dt.getTime())) return;
        const b = bucketMap.get(String(dt.getFullYear()));
        if (b) {
          b.total++;
          if (QUALIFIED_LEAD_STAGES.has(l.status || "New")) b.qualified++;
        }
      });
      return buckets;
    }

    if (granularity === "monthly") {
      for (let i = 11; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const label = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
        const obj = { key, label, total: 0, qualified: 0 };
        buckets.push(obj);
        bucketMap.set(key, obj);
      }
      allLeads.forEach(l => {
        const dt = new Date(l.createdAt || l.updatedAt || "");
        if (isNaN(dt.getTime())) return;
        const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
        const b = bucketMap.get(key);
        if (b) {
          b.total++;
          if (QUALIFIED_LEAD_STAGES.has(l.status || "New")) b.qualified++;
        }
      });
      return buckets;
    }

    // Default: Daily (last 14 days)
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-US", { day: "2-digit", month: "short" });
      const obj = { key, label, total: 0, qualified: 0 };
      buckets.push(obj);
      bucketMap.set(key, obj);
    }
    allLeads.forEach(l => {
      const dt = new Date(l.createdAt || l.updatedAt || "");
      if (isNaN(dt.getTime())) return;
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
      const b = bucketMap.get(key);
      if (b) {
        b.total++;
        if (QUALIFIED_LEAD_STAGES.has(l.status || "New")) b.qualified++;
      }
    });
    return buckets;
  }

  function renderLeadTrendSvg(buckets) {
    const W = 760;
    const H = 225;
    const padL = 36;
    const padR = 16;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(4, ...buckets.map(b => b.total));
    const slotW = plotW / Math.max(buckets.length, 1);
    const barW = Math.min(20, Math.max(8, slotW * 0.34));

    const gridLines = [0, 0.5, 1].map(frac => {
      const val = Math.round(maxVal * frac);
      const y = (padT + plotH - plotH * frac).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />
        <text x="${padL - 8}" y="${Number(y) + 3}" text-anchor="end" fill="#71717a" font-size="10">${val}</text>
      `;
    }).join("");

    const trendPoints = [];
    const bars = buckets.map((b, i) => {
      const cx = padL + i * slotW + slotW / 2;
      const totalH = (b.total / maxVal) * plotH;
      const qualH = (b.qualified / maxVal) * plotH;
      const yTotal = padT + plotH - totalH;
      const yQual = padT + plotH - qualH;
      trendPoints.push(`${cx.toFixed(1)},${yTotal.toFixed(1)}`);
      return `
        <g>
          <title>${esc(b.label)}: ${b.total} total leads, ${b.qualified} qualified</title>
          <rect x="${(cx - barW - 1).toFixed(1)}" y="${yTotal.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(totalH, b.total ? 3 : 0).toFixed(1)}" rx="3" fill="url(#m4mGoldBarGrad)" />
          <rect x="${(cx + 1).toFixed(1)}" y="${yQual.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(qualH, b.qualified ? 3 : 0).toFixed(1)}" rx="3" fill="#34d399" />
          ${b.total > 0 ? `<text x="${(cx - barW / 2 - 1).toFixed(1)}" y="${Math.max(12, yTotal - 5).toFixed(1)}" text-anchor="middle" fill="#e2cca0" font-size="10" font-weight="700">${b.total}</text>` : ""}
          <text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#a1a1aa" font-size="10">${esc(b.label)}</text>
        </g>
      `;
    }).join("");

    return `
      <svg viewBox="0 0 ${W} ${H}" class="w-full h-56 overflow-visible" role="img" aria-label="Lead Volume Graph">
        <defs>
          <linearGradient id="m4mGoldBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f0dfc0" />
            <stop offset="100%" stop-color="#cfb27a" />
          </linearGradient>
        </defs>
        ${gridLines}
        <polyline fill="none" stroke="rgba(207,178,122,0.45)" stroke-width="2" points="${trendPoints.join(" ")}" />
        ${bars}
      </svg>
    `;
  }

  function renderQualificationChartHtml(leads) {
    const total = leads.length;
    const unqualified = leads.filter(l => !l.status || l.status === "New" || l.status === "Contacted").length;
    const qualified = leads.filter(l => QUALIFIED_LEAD_STAGES.has(l.status)).length;
    const closed = leads.filter(l => l.status === "Closed").length;
    const qualRate = total ? Math.round((qualified / total) * 100) : 0;

    const r = 52;
    const circ = 2 * Math.PI * r;
    const qLen = total ? (qualified / total) * circ : 0;
    const uLen = total ? (unqualified / total) * circ : 0;
    const cLen = total ? (closed / total) * circ : 0;

    const stageRows = [
      { stage: "New", note: "Lead Pool", color: "bg-amber-300" },
      { stage: "Contacted", note: "In Review", color: "bg-amber-500" },
      { stage: "Qualified", note: "Auto → Contacts ✓", color: "bg-emerald-400" },
      { stage: "Proposal Sent", note: "Auto → Contacts ✓", color: "bg-emerald-500" },
      { stage: "Won", note: "Auto → Contacts ✓", color: "bg-teal-400" },
      { stage: "Closed", note: "Archived", color: "bg-zinc-600" }
    ].map(item => {
      const count = leads.filter(l => (l.status || "New") === item.stage).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs gap-2">
            <span class="text-zinc-200 font-medium">${esc(item.stage)} <span class="text-[10px] ${QUALIFIED_LEAD_STAGES.has(item.stage) ? "text-emerald-300" : "text-zinc-500"}">(${esc(item.note)})</span></span>
            <span class="text-amber-300 font-semibold">${count} (${pct}%)</span>
          </div>
          <div class="h-2 rounded-full bg-black/80 border border-zinc-800 overflow-hidden">
            <div class="h-full rounded-full ${item.color}" style="width:${count ? Math.max(pct, 4) : 0}%"></div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div class="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center gap-5 bg-black/45 border border-zinc-800 rounded-xl p-4">
          <div class="relative w-36 h-36 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 140 140" class="w-36 h-36 -rotate-90" role="img" aria-label="Lead Qualification Ratio">
              <circle cx="70" cy="70" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14" />
              ${qualified ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="#34d399" stroke-width="14" stroke-dasharray="${qLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="0" />` : ""}
              ${unqualified ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="#cfb27a" stroke-width="14" stroke-dasharray="${uLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-qLen).toFixed(2)}" />` : ""}
              ${closed ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="#71717a" stroke-width="14" stroke-dasharray="${cLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-(qLen + uLen)).toFixed(2)}" />` : ""}
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div class="font-display text-xl font-bold text-emerald-400">${qualRate}%</div>
              <div class="text-[10px] uppercase tracking-wider text-zinc-400">Qualified</div>
            </div>
          </div>
          <div class="space-y-2 text-xs">
            <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span><span class="text-zinc-200">Qualified → Contacts: <strong class="text-emerald-300">${qualified}</strong></span></div>
            <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span><span class="text-zinc-200">Unqualified / Open: <strong class="text-amber-300">${unqualified}</strong></span></div>
            <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-zinc-500 inline-block"></span><span class="text-zinc-200">Closed / Dropped: <strong class="text-zinc-300">${closed}</strong></span></div>
          </div>
        </div>
        <div class="lg:col-span-7 space-y-2.5">${stageRows}</div>
      </div>
    `;
  }

  function renderAnalyticsDashboard() {
    if (!analyticsWidgetsContainer) return;
    const range = analyticsRangeEl ? analyticsRangeEl.value : "all";
    const leads = filterByRange(leadsState, "createdAt", range);
    const chats = filterByRange(chatSessionsState, "createdAt", range);
    const contacts = getMergedContacts();
    const layout = getAnalyticsLayout().filter(w => w.visible);
    const customMetrics = getCustomMetrics();

    const wonCount = leads.filter(l => l.status === "Won").length;
    const qualifiedCount = leads.filter(l => QUALIFIED_LEAD_STAGES.has(l.status)).length;
    const qualRate = leads.length ? Math.round((qualifiedCount / leads.length) * 100) : 0;
    const convRate = leads.length ? Math.round((wonCount / leads.length) * 100) : 0;
    const newCount = leads.filter(l => !l.status || l.status === "New").length;
    const upcomingAppts = appointmentsState.filter(a => a.status === "Scheduled" || a.status === "Rescheduled").length;
    const waitingChats = chats.filter(c => c.status === "waiting_support" || c.unreadAdmin > 0).length;
    const pubBlogs = blogsState.filter(b => b.status !== "draft").length;
    const draftBlogs = blogsState.length - pubBlogs;

    const countBy = (arr, fn) => {
      const counts = new Map();
      arr.forEach(x => {
        const key = (fn(x) || "Unspecified").trim() || "Unspecified";
        counts.set(key, (counts.get(key) || 0) + 1);
      });
      return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    };

    const stages = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Closed"];
    const funnelEntries = stages.map(st => [st, leads.filter(l => (l.status || "New") === st).length]);
    const sourceEntries = countBy(leads, l => l.source || "ChatBOT");
    const serviceEntries = countBy(leads, l => l.service || "General");
    const cityEntries = countBy(leads, l => l.city || "Unspecified").slice(0, 8);

    const blocks = [];
    layout.forEach(w => {
      if (w.id === "kpis") {
        blocks.push(`
          <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
            <div class="bg-zinc-900/75 border gold-border rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Total Leads</div>
              <div class="font-display text-2xl font-bold gold-gradient-text mt-1">${leads.length}</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">${newCount} New • ${leads.length - qualifiedCount} Open</div>
            </div>
            <div class="bg-zinc-900/75 border border-emerald-400/40 rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Qualified Rate</div>
              <div class="font-display text-2xl font-bold text-emerald-400 mt-1">${qualifiedCount} (${qualRate}%)</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">Synced to Contacts</div>
            </div>
            <div class="bg-zinc-900/75 border gold-border rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Contacts</div>
              <div class="font-display text-2xl font-bold text-white mt-1">${contacts.length}</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">Qualified &amp; Manual</div>
            </div>
            <div class="bg-zinc-900/75 border gold-border rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Won / Close %</div>
              <div class="font-display text-2xl font-bold text-emerald-300 mt-1">${wonCount} (${convRate}%)</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">Deal conversion KPI</div>
            </div>
            <div class="bg-zinc-900/75 border gold-border rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Appointments</div>
              <div class="font-display text-2xl font-bold text-amber-300 mt-1">${appointmentsState.length}</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">${upcomingAppts} active scheduled</div>
            </div>
            <div class="bg-zinc-900/75 border gold-border rounded-2xl p-4">
              <div class="text-[11px] text-zinc-400 uppercase tracking-wider">Chats &amp; Blogs</div>
              <div class="font-display text-2xl font-bold text-white mt-1">${chats.length} / ${pubBlogs}</div>
              <div class="text-[10px] text-zinc-500 mt-0.5">${waitingChats} replies • ${draftBlogs} drafts</div>
            </div>
          </div>
        `);
      } else if (w.id === "leadTrendChart") {
        const trendBuckets = buildLeadTrendBuckets(leadsState, leadTrendGranularity);
        const btnCls = (g) => leadTrendGranularity === g
          ? "px-3 py-1.5 bg-amber-400 text-black font-semibold text-xs"
          : "px-3 py-1.5 bg-black text-amber-300 font-semibold text-xs hover:bg-zinc-900";
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 class="font-display text-base font-bold gold-gradient-text">Lead Acquisition Graph (${esc(leadTrendGranularity.charAt(0).toUpperCase() + leadTrendGranularity.slice(1))})</h3>
                <p class="text-[11px] text-zinc-400">Compare Total Leads (Gold) vs Qualified Leads (Emerald) across Daily, Monthly &amp; Yearly periods.</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="hidden sm:flex items-center gap-3 text-[11px] text-zinc-300">
                  <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block"></span>Total</span>
                  <span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"></span>Qualified</span>
                </div>
                <div class="inline-flex rounded-xl border gold-border overflow-hidden">
                  <button type="button" data-trend-granularity="daily" class="${btnCls("daily")}">Daily</button>
                  <button type="button" data-trend-granularity="monthly" class="${btnCls("monthly")}">Monthly</button>
                  <button type="button" data-trend-granularity="yearly" class="${btnCls("yearly")}">Yearly</button>
                </div>
              </div>
            </div>
            <div class="bg-black/50 border border-zinc-800 rounded-xl p-3 sm:p-4 overflow-x-auto">
              ${renderLeadTrendSvg(trendBuckets)}
            </div>
          </div>
        `);
      } else if (w.id === "leadQualificationChart") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-display text-base font-bold gold-gradient-text">Lead Qualification Breakdown &amp; Contact Sync KPI</h3>
                <p class="text-[11px] text-zinc-400">Only leads in Qualified, Proposal Sent, or Won automatically promote into Contacts.</p>
              </div>
              <span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-semibold">${qualRate}% Qualified</span>
            </div>
            ${renderQualificationChartHtml(leads)}
          </div>
        `);
      } else if (w.id === "customMetrics" && customMetrics.length) {
        const cardsHtml = customMetrics.map(cm => {
          const count = leads.filter(l => {
            if (cm.source !== "all" && (l.source || "") !== cm.source) return false;
            if (cm.status !== "all" && (l.status || "") !== cm.status) return false;
            if (cm.service && !String(l.service || "").toLowerCase().includes(cm.service.toLowerCase())) return false;
            if (cm.city && !String(l.city || "").toLowerCase().includes(cm.city.toLowerCase())) return false;
            return true;
          }).length;
          return `
            <div class="bg-zinc-900/75 border border-amber-400/40 rounded-2xl p-4 flex items-start justify-between gap-2">
              <div>
                <div class="text-xs font-semibold text-amber-300">${esc(cm.title)}</div>
                <div class="font-display text-2xl font-bold text-white mt-1">${count}</div>
                <div class="text-[10px] text-zinc-400 mt-0.5">${esc([cm.source !== "all" ? cm.source : "", cm.status !== "all" ? cm.status : "", cm.service, cm.city].filter(Boolean).join(" • ") || "All Leads")}</div>
              </div>
              <button type="button" data-del-metric="${esc(cm.id)}" class="text-zinc-500 hover:text-red-400 text-xs">✕</button>
            </div>
          `;
        }).join("");
        blocks.push(`
          <div class="space-y-2">
            <div class="text-xs font-semibold uppercase tracking-wider text-amber-300">Your Custom KPI Cards</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">${cardsHtml}</div>
          </div>
        `);
      } else if (w.id === "funnel") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-display text-base font-bold gold-gradient-text">Lead Pipeline Funnel</h3>
              <span class="text-[11px] text-zinc-400">Across 6 Zoho Stages</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${renderBarListHtml(funnelEntries, leads.length, "from-amber-200 via-amber-400 to-amber-600")}
            </div>
          </div>
        `);
      } else if (w.id === "sources") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-3">
            <h3 class="font-display text-base font-bold gold-gradient-text">Leads by Channel / Source</h3>
            ${renderBarListHtml(sourceEntries, leads.length, "from-emerald-400 to-emerald-600")}
          </div>
        `);
      } else if (w.id === "services") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-3">
            <h3 class="font-display text-base font-bold gold-gradient-text">Leads by Service Vertical</h3>
            ${renderBarListHtml(serviceEntries, leads.length, "from-amber-300 to-amber-600")}
          </div>
        `);
      } else if (w.id === "cities") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-3">
            <h3 class="font-display text-base font-bold gold-gradient-text">Top Cities &amp; Markets</h3>
            ${renderBarListHtml(cityEntries, leads.length, "from-sky-400 to-blue-600")}
          </div>
        `);
      } else if (w.id === "timeline") {
        const events = [
          ...leads.slice(0, 6).map(l => ({
            ts: l.createdAt || "",
            badge: l.source || "Lead",
            text: `${l.name || "Visitor"} (${l.service || "Inquiry"}) — Stage: ${l.status || "New"}`
          })),
          ...chats.slice(0, 4).map(c => ({
            ts: c.lastMessageAt || c.createdAt || "",
            badge: "Chat",
            text: `${c.visitorName || "Visitor"}: ${(c.lastMessage || "").slice(0, 60)}`
          }))
        ].sort((a, b) => String(b.ts).localeCompare(String(a.ts))).slice(0, 7);

        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 space-y-3">
            <h3 class="font-display text-base font-bold gold-gradient-text">Recent Activity Timeline</h3>
            <div class="space-y-2">
              ${events.length ? events.map(ev => `
                <div class="p-2.5 rounded-xl bg-black/55 border border-zinc-800 flex items-center justify-between gap-3 text-xs">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 text-[10px] font-semibold shrink-0">${esc(ev.badge)}</span>
                    <span class="text-zinc-200 truncate">${esc(ev.text)}</span>
                  </div>
                  <span class="text-[10px] text-zinc-500 shrink-0">${esc(ev.ts ? new Date(ev.ts).toLocaleDateString() : "")}</span>
                </div>
              `).join("") : `<p class="text-xs text-zinc-500 text-center py-4">No recent CRM activity yet.</p>`}
            </div>
          </div>
        `);
      } else if (w.id === "contentBot") {
        blocks.push(`
          <div class="bg-zinc-900/75 border gold-border rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>
              <div class="font-display text-base font-bold gold-gradient-text">Publishing &amp; AI Knowledge Health</div>
              <div class="text-zinc-400 mt-1">Static SEO Blog Engine + Anuj AI Grounding synced seamlessly.</div>
            </div>
            <div class="flex flex-wrap gap-3">
              <span class="px-3 py-1.5 rounded-xl bg-black border gold-border text-amber-300 font-semibold">${pubBlogs} Live Blog Pages</span>
              <span class="px-3 py-1.5 rounded-xl bg-black border gold-border text-emerald-300 font-semibold">${qaState.length} Trained Q&amp;As</span>
              <span class="px-3 py-1.5 rounded-xl bg-black border gold-border text-zinc-300 font-semibold">${supportStatusState.is_online ? "Support Online" : "Support Offline"}</span>
            </div>
          </div>
        `);
      }
    });

    analyticsWidgetsContainer.innerHTML = blocks.join("");
    analyticsWidgetsContainer.querySelectorAll("[data-trend-granularity]").forEach(btn => {
      btn.addEventListener("click", () => {
        leadTrendGranularity = btn.getAttribute("data-trend-granularity") || "daily";
        renderAnalyticsDashboard();
      });
    });
    analyticsWidgetsContainer.querySelectorAll("[data-del-metric]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-metric");
        saveJsonStorage(CUSTOM_METRICS_KEY, getCustomMetrics().filter(m => m.id !== id));
        renderAnalyticsDashboard();
      });
    });
  }

  // ==================== LEADS PIPELINE (KANBAN + TABLE) ====================
  function getFilteredLeads() {
    const q = (leadSearchEl ? leadSearchEl.value : "").trim().toLowerCase();
    const src = sourceFilterEl ? sourceFilterEl.value : "all";
    const st = statusFilterEl ? statusFilterEl.value : "all";
    return leadsState.filter(l => {
      const okSrc = src === "all" || l.source === src;
      const okSt = st === "all" || l.status === st;
      const hay = `${l.name} ${l.phone} ${l.email} ${l.company} ${l.service} ${l.city} ${l.notes}`.toLowerCase();
      return okSrc && okSt && (!q || hay.includes(q));
    });
  }

  async function updateLeadRecord(leadId, patch) {
    let target = null;
    let prevStatus = "";
    leadsState = leadsState.map(l => {
      if (l.id !== leadId) return l;
      prevStatus = l.status || "New";
      target = { ...l, ...patch, updatedAt: new Date().toISOString() };
      return target;
    });
    if (bridge) bridge.saveLeads(leadsState);
    if (isSupabaseMode() && supabaseAuthed && target) {
      try { await sb.upsertLead(target); } catch (e) { showBanner(e.message, true); }
    }
    updateSidebarBadges();
    renderAnalyticsDashboard();
    renderContactsTable();
    if (patch.status && !QUALIFIED_LEAD_STAGES.has(prevStatus) && QUALIFIED_LEAD_STAGES.has(patch.status)) {
      showBanner(`Lead marked ${patch.status} and promoted to Contacts!`);
    }
  }

  async function deleteLeadRecord(leadId) {
    if (!confirm("Delete this lead from CRM?")) return;
    leadsState = leadsState.filter(l => l.id !== leadId);
    if (bridge) bridge.saveLeads(leadsState);
    if (isSupabaseMode() && supabaseAuthed) {
      try { await sb.deleteLead(leadId); } catch (_) {}
    }
    updateSidebarBadges();
    renderAnalyticsDashboard();
    renderLeadsView();
    showBanner("Lead removed.");
  }

  function renderLeadsView() {
    const list = getFilteredLeads();
    if (leadsEmpty) leadsEmpty.classList.toggle("hidden", list.length > 0);
    const statuses = ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Closed"];

    if (leadsViewMode === "kanban") {
      if (leadsKanbanWrap) leadsKanbanWrap.classList.remove("hidden");
      if (leadsTableWrap) leadsTableWrap.classList.add("hidden");
      if (leadsKanbanWrap) {
        leadsKanbanWrap.innerHTML = statuses.map(stage => {
          const cards = list.filter(l => (l.status || "New") === stage);
          return `
            <div class="bg-black/60 border border-zinc-800 rounded-xl p-3 flex flex-col gap-2.5 min-h-[240px]">
              <div class="flex items-center justify-between pb-2 border-b gold-border">
                <span class="text-xs font-bold text-amber-300 uppercase tracking-wider">${esc(stage)}</span>
                <span class="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-700 text-[10px] font-bold text-white">${cards.length}</span>
              </div>
              <div class="space-y-2 flex-1">
                ${cards.length ? cards.map(l => `
                  <div class="bg-zinc-900/90 border border-zinc-800 hover:border-amber-400/50 rounded-xl p-3 space-y-1.5 text-xs transition">
                    <div class="flex items-start justify-between gap-2">
                      <span class="font-bold text-white truncate">${esc(l.name || "Unnamed")}</span>
                      <span class="px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-300 text-[10px] shrink-0">${esc(l.source)}</span>
                    </div>
                    <div class="text-[11px] text-zinc-400 truncate">${esc(l.company || "Individual")} • ${esc(l.city || "India")}</div>
                    <div class="text-[11px] text-amber-200">${esc(l.service || "General")}</div>
                    <div class="text-[11px] text-zinc-300">${l.phone ? `<a href="tel:${esc(l.phone)}" class="hover:text-amber-300">${esc(l.phone)}</a>` : ""}</div>
                    <div class="flex items-center justify-between gap-1.5 pt-1.5 border-t border-zinc-800">
                      <select data-lead-status="${esc(l.id)}" class="bg-black border gold-border rounded px-1.5 py-1 text-[10px] text-amber-200 flex-1">
                        ${statuses.map(st => `<option value="${st}" ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                      <button type="button" data-lead-book="${esc(l.id)}" title="Schedule Appointment" class="px-1.5 py-1 rounded border gold-border text-[10px] text-amber-300 hover:bg-amber-400 hover:text-black">📅</button>
                      <button type="button" data-lead-del="${esc(l.id)}" class="px-2 py-1 rounded border border-red-400/30 text-[10px] text-red-300">✕</button>
                    </div>
                  </div>
                `).join("") : `<div class="text-[11px] text-zinc-600 text-center py-6">No leads</div>`}
              </div>
            </div>
          `;
        }).join("");
      }
    } else {
      if (leadsKanbanWrap) leadsKanbanWrap.classList.add("hidden");
      if (leadsTableWrap) leadsTableWrap.classList.remove("hidden");
      if (leadsTbody) {
        leadsTbody.innerHTML = list.map(l => {
          const dt = l.createdAt ? new Date(l.createdAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" }) : "";
          return `
            <tr class="hover:bg-black/40 transition">
              <td class="py-3 px-3 whitespace-nowrap">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/15 border border-amber-400/30 text-amber-300">${esc(l.source)}</span>
                <div class="text-[11px] text-zinc-500 mt-1">${esc(dt)}</div>
              </td>
              <td class="py-3 px-3">
                <div class="font-semibold text-white">${esc(l.name || "Unnamed")}</div>
                <div class="text-xs text-zinc-400">${esc(l.company || "—")}</div>
              </td>
              <td class="py-3 px-3">
                <div class="text-amber-200">${esc(l.phone || "—")}</div>
                <div class="text-xs text-zinc-400">${esc(l.email || "—")}</div>
              </td>
              <td class="py-3 px-3">
                <div class="text-white">${esc(l.service || "—")}</div>
                <div class="text-xs text-zinc-400">${esc(l.city || "—")}</div>
              </td>
              <td class="py-3 px-3">
                <select data-lead-status="${esc(l.id)}" class="bg-black border gold-border rounded-lg px-2.5 py-1.5 text-xs text-amber-300">
                  ${statuses.map(st => `<option value="${st}" ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td class="py-3 px-3 min-w-[180px]">
                <input type="text" data-lead-notes="${esc(l.id)}" value="${esc(l.notes || l.details || "")}" placeholder="Add follow-up note..."
                  class="w-full bg-black/70 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200" />
              </td>
              <td class="py-3 px-3 text-right whitespace-nowrap space-x-1">
                <button type="button" data-lead-book="${esc(l.id)}" title="Schedule Appointment" class="px-2 py-1 rounded-lg border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">📅 Book</button>
                <button type="button" data-lead-del="${esc(l.id)}" class="px-2.5 py-1 rounded-lg border border-red-400/40 text-[11px] text-red-300 hover:bg-red-500/20">Delete</button>
              </td>
            </tr>
          `;
        }).join("");
      }
    }

    document.querySelectorAll("[data-lead-status]").forEach(sel => {
      sel.addEventListener("change", async () => {
        const nextStatus = sel.value;
        await updateLeadRecord(sel.getAttribute("data-lead-status"), { status: nextStatus });
        renderLeadsView();
        if (!QUALIFIED_LEAD_STAGES.has(nextStatus)) {
          showBanner(`Lead stage updated to ${nextStatus}.`);
        }
      });
    });

    document.querySelectorAll("[data-lead-book]").forEach(btn => {
      btn.addEventListener("click", () => {
        const lead = leadsState.find(x => x.id === btn.getAttribute("data-lead-book"));
        if (lead) openAppointmentModal({ leadId: lead.id, clientName: lead.name, phone: lead.phone, email: lead.email, company: lead.company, title: `${lead.service || "Project"} Discussion — ${lead.name || lead.company || "Client"}`, location: lead.city || "" });
      });
    });

    document.querySelectorAll("[data-lead-notes]").forEach(inp => {
      inp.addEventListener("change", async () => {
        await updateLeadRecord(inp.getAttribute("data-lead-notes"), { notes: inp.value.trim() });
        showBanner("Lead notes saved.");
      });
    });

    document.querySelectorAll("[data-lead-del]").forEach(btn => {
      btn.addEventListener("click", () => deleteLeadRecord(btn.getAttribute("data-lead-del")));
    });
  }

  // ==================== CONTACTS DIRECTORY ====================
  function renderContactsTable() {
    if (!contactsTbody) return;
    const all = getMergedContacts();
    if (contactCityFilterEl) {
      const prevCity = contactCityFilterEl.value;
      const cities = [...new Set(all.map(c => c.city).filter(Boolean))].sort();
      contactCityFilterEl.innerHTML = `<option value="all">All Cities</option>` + cities.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
      if (cities.includes(prevCity)) contactCityFilterEl.value = prevCity;
    }

    const q = (contactSearchEl ? contactSearchEl.value : "").trim().toLowerCase();
    const cityF = contactCityFilterEl ? contactCityFilterEl.value : "all";
    const list = all.filter(c => {
      const cityOk = cityF === "all" || (c.city || "") === cityF;
      const hay = `${c.name} ${c.phone} ${c.email} ${c.company} ${c.city} ${c.role} ${c.tags} ${c.notes}`.toLowerCase();
      return cityOk && (!q || hay.includes(q));
    });

    if (contactsEmpty) contactsEmpty.classList.toggle("hidden", list.length > 0);
    contactsTbody.innerHTML = list.map(c => {
      const cleanWa = String(c.phone || "").replace(/\D/g, "");
      const waNum = cleanWa.length === 10 ? `91${cleanWa}` : cleanWa;
      return `
        <tr class="hover:bg-black/40 transition">
          <td class="py-3 px-3">
            <div class="font-semibold text-white">${esc(c.name)}</div>
            <div class="text-xs text-zinc-400">${esc(c.role || "Contact")}</div>
          </td>
          <td class="py-3 px-3">
            <div class="text-white">${esc(c.company || "—")}</div>
            <div class="text-xs text-zinc-400">${esc(c.city || "—")}</div>
          </td>
          <td class="py-3 px-3">
            <div class="text-amber-200">${esc(c.phone || "—")}</div>
            <div class="text-xs text-zinc-400">${esc(c.email || "—")}</div>
          </td>
          <td class="py-3 px-3">
            <span class="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 text-[10px] font-semibold">${esc(c.tags || c.source)}</span>
            ${c.notes ? `<div class="text-[11px] text-zinc-500 truncate max-w-[160px] mt-1">${esc(c.notes)}</div>` : ""}
          </td>
          <td class="py-3 px-3 whitespace-nowrap text-xs text-zinc-300">
            ${c.leadCount} Lead(s) • ${c.chatCount} Chat(s)
          </td>
          <td class="py-3 px-3 text-right whitespace-nowrap space-x-1">
            ${c.phone ? `<a href="tel:${esc(c.phone)}" title="Call" class="px-2 py-1 rounded border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">📞</a>` : ""}
            ${waNum ? `<a href="https://wa.me/${esc(waNum)}" target="_blank" rel="noopener" title="WhatsApp" class="px-2 py-1 rounded border border-emerald-400/40 text-[11px] text-emerald-300 hover:bg-emerald-500/20">💬</a>` : ""}
            ${c.email ? `<a href="mailto:${esc(c.email)}" title="Email" class="px-2 py-1 rounded border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400">✉️</a>` : ""}
            <button type="button" data-ct-book="${esc(c.id)}" title="Schedule Appointment" class="px-2 py-1 rounded border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">📅</button>
            <button type="button" data-ct-edit="${esc(c.id)}" class="px-2 py-1 rounded border gold-border text-[11px] text-amber-300">Edit</button>
            ${c.isManual ? `<button type="button" data-ct-del="${esc(c.id)}" class="px-2 py-1 rounded border border-red-400/40 text-[11px] text-red-300">Del</button>` : ""}
          </td>
        </tr>
      `;
    }).join("");

    contactsTbody.querySelectorAll("[data-ct-book]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = getMergedContacts().find(x => x.id === btn.getAttribute("data-ct-book"));
        if (c) openAppointmentModal({ clientName: c.name, phone: c.phone, email: c.email, company: c.company, title: `Client Meeting — ${c.name || c.company || "Partner"}`, location: c.city || "" });
      });
    });

    contactsTbody.querySelectorAll("[data-ct-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = getMergedContacts().find(x => x.id === btn.getAttribute("data-ct-edit"));
        if (!c || !contactModal) return;
        if (contactModalHeading) contactModalHeading.textContent = "Edit Contact";
        if (contactEditId) contactEditId.value = c.isManual ? c.id : "";
        if (contactNameInput) contactNameInput.value = c.name || "";
        if (contactPhoneInput) contactPhoneInput.value = c.phone || "";
        if (contactEmailInput) contactEmailInput.value = c.email || "";
        if (contactCompanyInput) contactCompanyInput.value = c.company || "";
        if (contactCityInput) contactCityInput.value = c.city || "";
        if (contactRoleInput) contactRoleInput.value = c.role || "";
        if (contactTagsInput) contactTagsInput.value = c.tags || "";
        if (contactNotesInput) contactNotesInput.value = c.notes || "";
        contactModal.classList.remove("hidden");
        contactModal.classList.add("flex");
      });
    });

    contactsTbody.querySelectorAll("[data-ct-del]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this manual contact?")) return;
        const id = btn.getAttribute("data-ct-del");
        manualContactsState = manualContactsState.filter(x => x.id !== id);
        saveJsonStorage(CONTACTS_KEY, manualContactsState);
        if (isSupabaseMode() && supabaseAuthed && typeof sb.deleteContact === "function") {
          try { await sb.deleteContact(id); } catch (_) {}
        }
        updateSidebarBadges();
        renderContactsTable();
        showBanner("Contact deleted.");
      });
    });
  }

  // ==================== APPOINTMENTS & SCHEDULE ====================
  function openAppointmentModal(prefill = {}) {
    if (!apptModal) return;
    const isEdit = Boolean(prefill.id);
    if (apptModalHeading) apptModalHeading.textContent = isEdit ? "Edit Appointment" : "Schedule Appointment";
    if (apptForm) apptForm.reset();

    if (apptLinkSelect) {
      const qualifiedPool = getMergedContacts();
      apptLinkSelect.innerHTML = `<option value="">-- Enter client details manually --</option>` + qualifiedPool.map((c, idx) =>
        `<option value="${idx}">${esc(c.name)}${c.company ? ` (${esc(c.company)})` : ""}${c.phone ? ` • ${esc(c.phone)}` : ""}</option>`
      ).join("");
    }

    if (apptEditId) apptEditId.value = prefill.id || "";
    if (apptLeadId) apptLeadId.value = prefill.leadId || "";
    if (apptTitleInput) apptTitleInput.value = prefill.title || "";
    if (apptTypeInput && prefill.meetingType) apptTypeInput.value = prefill.meetingType;
    if (apptClientNameInput) apptClientNameInput.value = prefill.clientName || "";
    if (apptCompanyInput) apptCompanyInput.value = prefill.company || "";
    if (apptPhoneInput) apptPhoneInput.value = prefill.phone || "";
    if (apptEmailInput) apptEmailInput.value = prefill.email || "";
    if (apptDateInput) apptDateInput.value = prefill.date || todayIso();
    if (apptTimeInput) apptTimeInput.value = prefill.time || "11:00";
    if (apptStatusInput) apptStatusInput.value = prefill.status || "Scheduled";
    if (apptAssigneeInput && prefill.assignedTo) apptAssigneeInput.value = prefill.assignedTo;
    if (apptLocationInput) apptLocationInput.value = prefill.location || "";
    if (apptNotesInput) apptNotesInput.value = prefill.notes || "";

    apptModal.classList.remove("hidden");
    apptModal.classList.add("flex");
  }

  function renderAppointmentsView() {
    if (!apptGridEl) return;
    const today = todayIso();
    const total = appointmentsState.length;
    const upcomingCount = appointmentsState.filter(a => (a.status === "Scheduled" || a.status === "Rescheduled") && (a.date || "") >= today).length;
    const todayCount = appointmentsState.filter(a => a.date === today && a.status !== "Cancelled").length;
    const completedCount = appointmentsState.filter(a => a.status === "Completed").length;

    if (apptSummaryStrip) {
      apptSummaryStrip.innerHTML = `
        <div class="bg-black/60 border border-zinc-800 rounded-xl p-3">
          <div class="text-[10px] uppercase tracking-wider text-zinc-400">Total Booked</div>
          <div class="font-display text-xl font-bold gold-gradient-text mt-0.5">${total}</div>
        </div>
        <div class="bg-black/60 border border-zinc-800 rounded-xl p-3">
          <div class="text-[10px] uppercase tracking-wider text-zinc-400">Upcoming</div>
          <div class="font-display text-xl font-bold text-amber-300 mt-0.5">${upcomingCount}</div>
        </div>
        <div class="bg-black/60 border border-zinc-800 rounded-xl p-3">
          <div class="text-[10px] uppercase tracking-wider text-zinc-400">Today</div>
          <div class="font-display text-xl font-bold text-white mt-0.5">${todayCount}</div>
        </div>
        <div class="bg-black/60 border border-zinc-800 rounded-xl p-3">
          <div class="text-[10px] uppercase tracking-wider text-zinc-400">Completed</div>
          <div class="font-display text-xl font-bold text-emerald-400 mt-0.5">${completedCount}</div>
        </div>
      `;
    }

    const q = (apptSearchEl ? apptSearchEl.value : "").trim().toLowerCase();
    const stFilter = apptStatusFilterEl ? apptStatusFilterEl.value : "all";
    const timeFilter = apptTimeFilterEl ? apptTimeFilterEl.value : "all";

    const filtered = appointmentsState.filter(a => {
      if (stFilter !== "all" && a.status !== stFilter) return false;
      if (timeFilter === "today" && a.date !== today) return false;
      if (timeFilter === "upcoming" && (a.date || "") < today) return false;
      if (timeFilter === "past" && (a.date || "") >= today) return false;
      const hay = `${a.title} ${a.clientName} ${a.company} ${a.phone} ${a.assignedTo} ${a.meetingType} ${a.location} ${a.notes}`.toLowerCase();
      return !q || hay.includes(q);
    }).sort((a, b) => `${a.date || ""}T${a.time || ""}`.localeCompare(`${b.date || ""}T${b.time || ""}`));

    if (apptEmptyEl) apptEmptyEl.classList.toggle("hidden", filtered.length > 0);

    const statusBadgeClass = (st) => {
      if (st === "Completed") return "bg-emerald-500/20 text-emerald-300 border-emerald-400/40";
      if (st === "Cancelled") return "bg-red-500/15 text-red-300 border-red-400/40";
      if (st === "Rescheduled") return "bg-sky-500/20 text-sky-300 border-sky-400/40";
      return "bg-amber-400/15 text-amber-300 border-amber-400/40";
    };

    apptGridEl.innerHTML = filtered.map(a => `
      <div class="bg-black/65 border border-zinc-800 hover:border-amber-400/40 rounded-2xl p-4 space-y-3 transition flex flex-col justify-between">
        <div class="space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/15 text-amber-300">${esc(a.meetingType || "Meeting")}</span>
              <h3 class="font-bold text-sm text-white mt-1.5">${esc(a.title || "Client Appointment")}</h3>
            </div>
            <select data-appt-status="${esc(a.id)}" class="px-2 py-1 rounded-lg border text-[10px] font-semibold bg-zinc-950 ${statusBadgeClass(a.status)}">
              ${["Scheduled", "Rescheduled", "Completed", "Cancelled"].map(st => `<option value="${st}" ${a.status === st ? "selected" : ""}>${st}</option>`).join("")}
            </select>
          </div>
          <div class="text-xs text-amber-200 font-medium">📅 ${esc(a.date || "TBD")} • 🕒 ${esc(a.time || "TBD")}</div>
          <div class="text-xs text-zinc-300">
            <div><strong class="text-white">${esc(a.clientName)}</strong>${a.company ? ` (${esc(a.company)})` : ""}</div>
            ${a.phone ? `<div class="text-zinc-400 mt-0.5">📞 <a href="tel:${esc(a.phone)}" class="hover:text-amber-300">${esc(a.phone)}</a>${a.email ? ` • ${esc(a.email)}` : ""}</div>` : ""}
          </div>
          <div class="text-[11px] text-zinc-400 space-y-0.5 pt-1 border-t border-zinc-800/80">
            <div><span class="text-zinc-500">Assigned:</span> <span class="text-zinc-200">${esc(a.assignedTo || "Shikha Sharma")}</span></div>
            ${a.location ? `<div><span class="text-zinc-500">Location/Link:</span> <span class="text-zinc-200">${esc(a.location)}</span></div>` : ""}
            ${a.notes ? `<div class="text-zinc-500 italic line-clamp-2 pt-0.5">"${esc(a.notes)}"</div>` : ""}
          </div>
        </div>
        <div class="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800/80">
          <button type="button" data-appt-edit="${esc(a.id)}" class="px-3 py-1 rounded-lg border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">Edit</button>
          <button type="button" data-appt-del="${esc(a.id)}" class="px-2.5 py-1 rounded-lg border border-red-400/40 text-[11px] text-red-300 hover:bg-red-500/20">Delete</button>
        </div>
      </div>
    `).join("");

    apptGridEl.querySelectorAll("[data-appt-status]").forEach(sel => {
      sel.addEventListener("change", async () => {
        const id = sel.getAttribute("data-appt-status");
        let updated = null;
        appointmentsState = appointmentsState.map(x => {
          if (x.id !== id) return x;
          updated = { ...x, status: sel.value, updatedAt: new Date().toISOString() };
          return updated;
        });
        saveJsonStorage(APPOINTMENTS_KEY, appointmentsState);
        if (isSupabaseMode() && supabaseAuthed && updated && typeof sb.upsertAppointment === "function") {
          try { await sb.upsertAppointment(updated); } catch (_) {}
        }
        renderAppointmentsView();
        renderAnalyticsDashboard();
        showBanner(`Appointment marked ${sel.value}.`);
      });
    });

    apptGridEl.querySelectorAll("[data-appt-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const a = appointmentsState.find(x => x.id === btn.getAttribute("data-appt-edit"));
        if (a) openAppointmentModal(a);
      });
    });

    apptGridEl.querySelectorAll("[data-appt-del]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this appointment?")) return;
        const id = btn.getAttribute("data-appt-del");
        appointmentsState = appointmentsState.filter(x => x.id !== id);
        saveJsonStorage(APPOINTMENTS_KEY, appointmentsState);
        if (isSupabaseMode() && supabaseAuthed && typeof sb.deleteAppointment === "function") {
          try { await sb.deleteAppointment(id); } catch (_) {}
        }
        updateSidebarBadges();
        renderAppointmentsView();
        renderAnalyticsDashboard();
        showBanner("Appointment deleted.");
      });
    });
  }

  // ==================== LIVE SUPPORT & CHAT HISTORY ====================
  function renderChatSessionsList() {
    if (!chatSessionList) return;
    const f = chatFilterEl ? chatFilterEl.value : "all";
    const list = chatSessionsState.filter(c => f === "all" || c.status === f);
    if (!list.length) {
      chatSessionList.innerHTML = `<div class="text-xs text-zinc-500 text-center py-8">No visitor conversations yet.</div>`;
      return;
    }

    chatSessionList.innerHTML = list.map(c => {
      const selected = c.id === activeSessionId;
      const needsReply = c.status === "waiting_support" || c.unreadAdmin > 0;
      const cls = selected ? "border-amber-400 bg-amber-400/10" : "border-zinc-800 bg-black/60 hover:border-amber-400/40";
      return `
        <button type="button" data-chat-id="${esc(c.id)}" class="w-full text-left p-3 rounded-xl border ${cls} transition space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-xs text-white truncate">${esc(c.visitorName || "Visitor")}</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full ${needsReply ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-800 text-zinc-400"}">${esc(c.status)}</span>
          </div>
          <div class="text-[11px] text-amber-300 truncate">${esc(c.service || "General Inquiry")}${c.visitorCity ? " • " + esc(c.visitorCity) : ""}</div>
          <div class="text-[11px] text-zinc-400 truncate">${esc(c.lastMessage || "No messages yet")}</div>
        </button>
      `;
    }).join("");

    chatSessionList.querySelectorAll("[data-chat-id]").forEach(btn => {
      btn.addEventListener("click", async () => {
        activeSessionId = btn.getAttribute("data-chat-id");
        renderChatSessionsList();
        await renderActiveChatThread(activeSessionId);
      });
    });
  }

  async function renderActiveChatThread(sessionId) {
    const s = chatSessionsState.find(x => x.id === sessionId);
    if (!s) return;

    if (activeChatName) activeChatName.textContent = s.visitorName || "Website Visitor";
    if (activeChatMeta) {
      activeChatMeta.textContent = [
        s.service && `Service: ${s.service}`,
        s.visitorPhone && `Phone: ${s.visitorPhone}`,
        s.visitorEmail && `Email: ${s.visitorEmail}`,
        s.visitorCompany && `Company: ${s.visitorCompany}`,
        s.visitorCity && `City: ${s.visitorCity}`
      ].filter(Boolean).join(" • ") || "Live visitor chat session";
    }
    if (activeChatControls) activeChatControls.classList.remove("hidden");
    if (replyInput) {
      replyInput.disabled = false;
      replyInput.placeholder = `Reply live as ${supportStatusState.agent_name || "M4M Support Team"}...`;
    }
    if (replySendBtn) replySendBtn.disabled = false;

    let msgs = bridge ? bridge.getChatMessages(sessionId) : [];
    if (isSupabaseMode() && supabaseAuthed) {
      try {
        const cloudMsgs = await sb.fetchChatMessagesAdmin(sessionId);
        if (cloudMsgs.length) msgs = cloudMsgs;
        if (s.unreadAdmin > 0) {
          s.unreadAdmin = 0;
          await sb.updateChatSessionAdmin(sessionId, { unread_admin: 0 });
        }
      } catch (_) {}
    }

    if (chatHistoryBox) {
      chatHistoryBox.innerHTML = msgs.length
        ? msgs.map(m => {
            const isVisitor = m.sender === "visitor";
            const isSup = m.sender === "support";
            const align = isVisitor ? "self-start bg-zinc-800 text-zinc-100" : isSup ? "self-end bg-emerald-500/20 border border-emerald-400/40 text-emerald-100" : "self-end bg-amber-400/15 border border-amber-400/30 text-amber-100";
            const who = isVisitor ? (s.visitorName || "Visitor") : (m.senderName || (isSup ? "Support" : "Anuj"));
            const tm = m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
            return `<div class="max-w-[82%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${align}"><div>${esc(m.message)}</div><div class="text-[10px] opacity-65 mt-1">${esc(who)} • ${esc(tm)}</div></div>`;
          }).join("")
        : `<p class="text-zinc-500 text-xs text-center my-auto">No messages in this thread yet.</p>`;
      chatHistoryBox.scrollTop = chatHistoryBox.scrollHeight;
    }
  }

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

  // ==================== BLOGS & SEO STUDIO (WORKBENCH INTEGRATED) ====================
  function updateCharCounter(inputEl, countEl, minRec, maxRec) {
    if (!inputEl || !countEl) return;
    const len = (inputEl.value || "").trim().length;
    countEl.textContent = `${len} / ${maxRec} chars`;
    if (len === 0) countEl.className = "text-[11px] text-zinc-400";
    else if (len >= minRec && len <= maxRec) countEl.className = "text-[11px] font-semibold text-emerald-400";
    else if (len > maxRec) countEl.className = "text-[11px] font-semibold text-red-400";
    else countEl.className = "text-[11px] font-semibold text-amber-300";
  }

  function checkSlugAvailability() {
    if (!engine || !wbSlug || !wbSlugStatus) return true;
    const clean = engine.slugify(wbSlug.value);
    const currentId = wbEditId ? wbEditId.value.trim() : "";
    const duplicate = blogsState.some(p => p.slug === clean && p.id !== currentId);
    if (wbUrlPreview) wbUrlPreview.textContent = clean ? engine.getBlogUrl(clean) : `${engine.SITE_BASE_URL}/asset/blog/`;
    if (wbCanonicalUrl && !canonicalManuallyEdited && clean) wbCanonicalUrl.value = engine.getBlogUrl(clean);
    if (!clean) {
      wbSlugStatus.textContent = "Required";
      wbSlugStatus.className = "text-[11px] font-semibold text-zinc-500";
      return false;
    }
    if (duplicate) {
      wbSlugStatus.textContent = "Duplicate slug!";
      wbSlugStatus.className = "text-[11px] font-semibold text-red-400";
      return false;
    }
    wbSlugStatus.textContent = "Unique URL ready";
    wbSlugStatus.className = "text-[11px] font-semibold text-emerald-400";
    return true;
  }

  function renderSplitPreview() {
    if (!engine || !wbSplitPreviewBox || !wbSplitPreviewContent || wbSplitPreviewBox.classList.contains("hidden")) return;
    const prefix = typeof window.getAssetPrefix === "function" ? window.getAssetPrefix() : "";
    wbSplitPreviewContent.innerHTML = engine.renderMarkdown(wbContent ? wbContent.value : "", { imagePrefix: prefix });
  }

  function resetBlogEditor() {
    slugManuallyEdited = false;
    canonicalManuallyEdited = false;
    if (wbEditId) wbEditId.value = "";
    if (wbOriginalSlug) wbOriginalSlug.value = "";
    if (wbPostForm) wbPostForm.reset();
    if (wbStatus) wbStatus.value = "published";
    if (wbDate) wbDate.value = todayIso();
    if (wbUpdatedDate) wbUpdatedDate.value = todayIso();
    if (wbAuthor) wbAuthor.value = "Anuj Vishwakarma";
    if (wbReadTime) wbReadTime.value = "4 min read";
    if (wbCover) wbCover.value = "img/portfolio/main/256.jpg";
    if (wbRobots) wbRobots.value = "index, follow, max-image-preview:large";
    if (wbFormHeading) wbFormHeading.textContent = "Write New Blog Post";
    if (wbSavePostBtn) wbSavePostBtn.textContent = "Publish Blog & Generate HTML";
    updateCharCounter(wbSeoTitle, wbSeoTitleCount, 40, 60);
    updateCharCounter(wbSeoDesc, wbSeoDescCount, 110, 160);
    checkSlugAvailability();
    renderSplitPreview();
  }

  function collectBlogFormRecord(forcedStatus) {
    const slug = (engine ? engine.slugify(wbSlug.value || wbTitle.value) : wbSlug.value) || `post-${Date.now()}`;
    const title = wbTitle.value.trim();
    const excerpt = wbExcerpt.value.trim();
    const seoTitle = (wbSeoTitle.value || `${title} | Media 4 Masscomm Pvt. Ltd.`).trim();
    const seoDescription = (wbSeoDesc.value || excerpt).trim();
    const coverImage = (wbCover.value || "img/portfolio/main/256.jpg").trim();
    const existingId = wbEditId.value.trim();
    const norm = engine ? engine.normalizePost : (p) => p;
    return norm({
      id: existingId || slug,
      slug,
      status: forcedStatus || (wbStatus ? wbStatus.value : "published"),
      title,
      category: wbCategory.value,
      author: wbAuthor.value.trim() || "Media 4 Masscomm Editorial",
      date: wbDate.value || todayIso(),
      updatedDate: wbUpdatedDate.value || todayIso(),
      readTime: wbReadTime.value.trim() || "4 min read",
      coverImage,
      coverAlt: (wbCoverAlt.value || title).trim(),
      excerpt,
      content: wbContent.value.trim(),
      seoTitle,
      seoDescription,
      focusKeyword: wbFocusKeyword.value.trim(),
      secondaryKeywords: wbSecondaryKeywords.value.trim(),
      canonicalUrl: (wbCanonicalUrl.value || (engine ? engine.getBlogUrl(slug) : "")).trim(),
      ogTitle: (wbOgTitle.value || seoTitle).trim(),
      ogDescription: (wbOgDesc.value || seoDescription).trim(),
      ogImage: (wbOgImage.value || coverImage).trim(),
      robots: wbRobots ? wbRobots.value : "index, follow, max-image-preview:large"
    });
  }

  function renderBlogsTable() {
    if (blogsTotalLabel) blogsTotalLabel.textContent = String(blogsState.length);
    if (engine && wbPackageSummary) {
      const files = engine.buildPublishPackageFiles(blogsState, getRedirectsSafe());
      const htmlCount = files.filter(f => f.path.endsWith("/index.html")).length;
      wbPackageSummary.textContent = `${htmlCount} static HTML page${htmlCount === 1 ? "" : "s"} + sitemap + robots + blog-data.js (${files.length} files ready)`;
    }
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
        <td class="py-3 px-3 text-right whitespace-nowrap space-x-1">
          <button type="button" data-crm-blog-preview="${esc(b.id)}" class="px-2 py-1 rounded border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400">Preview</button>
          <button type="button" data-crm-blog-edit="${esc(b.id)}" class="px-2 py-1 rounded border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black">Edit</button>
          <button type="button" data-crm-blog-toggle="${esc(b.id)}" class="px-2 py-1 rounded border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400">${b.status === "published" ? "Unpublish" : "Publish"}</button>
          <button type="button" data-crm-blog-del="${esc(b.id)}" class="px-2 py-1 rounded border border-red-400/40 text-[11px] text-red-300 hover:bg-red-500/20">Del</button>
        </td>
      </tr>`).join("");

    blogsTbody.querySelectorAll("[data-crm-blog-preview]").forEach(btn => {
      btn.addEventListener("click", () => {
        const post = blogsState.find(x => x.id === btn.getAttribute("data-crm-blog-preview"));
        if (post && typeof window.openBlogReaderModal === "function") window.openBlogReaderModal(post);
      });
    });

    blogsTbody.querySelectorAll("[data-crm-blog-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const post = blogsState.find(x => x.id === btn.getAttribute("data-crm-blog-edit"));
        if (!post || !blogComposerBox) return;
        slugManuallyEdited = true;
        canonicalManuallyEdited = Boolean(engine && post.canonicalUrl && post.canonicalUrl !== engine.getBlogUrl(post.slug));
        wbEditId.value = post.id;
        wbOriginalSlug.value = post.slug || "";
        wbTitle.value = post.title || "";
        wbSlug.value = post.slug || "";
        wbCategory.value = post.category || "Real Estate Events";
        wbStatus.value = post.status || "published";
        wbAuthor.value = post.author || "Anuj Vishwakarma";
        wbDate.value = post.date || todayIso();
        wbUpdatedDate.value = todayIso();
        wbReadTime.value = post.readTime || "4 min read";
        wbCover.value = post.coverImage || "";
        wbCoverAlt.value = post.coverAlt || post.title || "";
        wbExcerpt.value = post.excerpt || "";
        wbSeoTitle.value = post.seoTitle || "";
        wbSeoDesc.value = post.seoDescription || "";
        wbFocusKeyword.value = post.focusKeyword || "";
        wbSecondaryKeywords.value = post.secondaryKeywords || "";
        wbCanonicalUrl.value = post.canonicalUrl || (engine ? engine.getBlogUrl(post.slug) : "");
        wbRobots.value = post.robots || "index, follow, max-image-preview:large";
        wbOgTitle.value = post.ogTitle || "";
        wbOgDesc.value = post.ogDescription || "";
        wbOgImage.value = post.ogImage || "";
        wbContent.value = post.content || "";
        if (wbFormHeading) wbFormHeading.textContent = "Edit Blog Post";
        if (wbSavePostBtn) wbSavePostBtn.textContent = "Update Blog & Regenerate HTML";
        updateCharCounter(wbSeoTitle, wbSeoTitleCount, 40, 60);
        updateCharCounter(wbSeoDesc, wbSeoDescCount, 110, 160);
        checkSlugAvailability();
        renderSplitPreview();
        blogComposerBox.classList.remove("hidden");
        blogComposerBox.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    blogsTbody.querySelectorAll("[data-crm-blog-toggle]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-crm-blog-toggle");
        let changed = null;
        blogsState = blogsState.map(b => {
          if (b.id !== id) return b;
          changed = { ...b, status: b.status === "published" ? "draft" : "published", updatedDate: todayIso() };
          return changed;
        });
        if (isSupabaseMode() && supabaseAuthed && changed) {
          try { await sb.upsertPost(changed, null); } catch (e) { showBanner(e.message, true); return; }
        }
        saveBlogsSafe(blogsState);
        updateSidebarBadges();
        renderAnalyticsDashboard();
        renderBlogsTable();
        showBanner("Blog status updated! Download ZIP / Push to GitHub or Trigger Rebuild to publish.");
      });
    });

    blogsTbody.querySelectorAll("[data-crm-blog-del]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-crm-blog-del");
        const target = blogsState.find(x => x.id === id);
        if (!target) return;
        if (!confirm(`Delete "${target.title}" (${target.status})?`)) return;
        if (isSupabaseMode() && supabaseAuthed) {
          try { await sb.deletePost(id); } catch (e) { showBanner(e.message, true); return; }
        }
        blogsState = blogsState.filter(x => x.id !== id);
        saveBlogsSafe(blogsState);
        updateSidebarBadges();
        renderAnalyticsDashboard();
        renderBlogsTable();
        showBanner("Blog post deleted.");
      });
    });
  }

  // ==================== CHATBOT SETTINGS & TRAINING ====================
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
      qaTbody.innerHTML = qaState.length ? qaState.map(q => `
        <tr class="hover:bg-black/40">
          <td class="py-2.5 px-3">
            <div class="font-semibold text-white">${esc(q.question)}</div>
            <div class="text-[11px] text-amber-300">${esc(q.category || "General")}</div>
            <div class="text-[10px] text-zinc-500">${esc(q.keywords || "")}</div>
          </td>
          <td class="py-2.5 px-3 text-zinc-300 max-w-xs">${esc(q.answerEn || "")}</td>
          <td class="py-2.5 px-3 text-zinc-400 max-w-xs">${esc(q.answerHi || "—")}</td>
          <td class="py-2.5 px-3 text-right whitespace-nowrap space-x-1">
            <button type="button" data-qa-edit="${esc(q.id)}" class="px-2 py-1 rounded border gold-border text-amber-300">Edit</button>
            <button type="button" data-qa-del="${esc(q.id)}" class="px-2 py-1 rounded border border-red-400/40 text-red-300">Del</button>
          </td>
        </tr>
      `).join("") : `<tr><td colspan="4" class="py-6 text-center text-zinc-500">No custom Q&amp;As yet.</td></tr>`;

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
          qaState = qaState.filter(x => x.id !== btn.getAttribute("data-qa-del"));
          await persistChatbotKnowledge("qa", qaState);
          renderChatbotTrainingUi();
          renderAnalyticsDashboard();
          showBanner("Q&A removed.");
        });
      });
    }

    if (articlesCountEl) articlesCountEl.textContent = String(articlesState.length);
    if (articlesListEl) {
      articlesListEl.innerHTML = articlesState.length ? articlesState.map(art => `
        <div class="p-3 rounded-xl bg-black/60 border border-zinc-800 space-y-1.5 text-xs">
          <div class="flex items-start justify-between gap-2">
            <div><div class="font-semibold text-white">${esc(art.title)}</div><div class="text-[10px] text-amber-300">${esc(art.keywords || "Article")}</div></div>
            <div class="flex gap-1"><button type="button" data-art-edit="${esc(art.id)}" class="px-2 py-0.5 rounded border gold-border text-[10px] text-amber-300">Edit</button><button type="button" data-art-del="${esc(art.id)}" class="px-2 py-0.5 rounded border border-red-400/40 text-[10px] text-red-300">Del</button></div>
          </div>
          <p class="text-[11px] text-zinc-400 line-clamp-2">${esc(art.content)}</p>
        </div>
      `).join("") : `<div class="text-xs text-zinc-500 text-center py-4">No custom articles imported yet (all ${pubBlogsCount} website blogs are active automatically).</div>`;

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
        });
      });
      articlesListEl.querySelectorAll("[data-art-del]").forEach(btn => {
        btn.addEventListener("click", async () => {
          articlesState = articlesState.filter(x => x.id !== btn.getAttribute("data-art-del"));
          await persistChatbotKnowledge("articles", articlesState);
          renderChatbotTrainingUi();
          showBanner("Training article deleted.");
        });
      });
    }

    if (macrosCountEl) macrosCountEl.textContent = String(macrosState.length);
    if (macrosListEl) {
      macrosListEl.innerHTML = macrosState.map(m => `
        <div class="p-2.5 rounded-xl bg-black/60 border border-zinc-800 flex items-start justify-between gap-2 text-xs">
          <div><div class="font-semibold text-amber-300">${esc(m.label)}</div><div class="text-[11px] text-zinc-400">${esc(m.text)}</div></div>
          <button type="button" data-macro-del="${esc(m.id)}" class="px-2 py-0.5 rounded border border-red-400/40 text-[10px] text-red-300 shrink-0">Del</button>
        </div>
      `).join("");
      macrosListEl.querySelectorAll("[data-macro-del]").forEach(btn => {
        btn.addEventListener("click", async () => {
          macrosState = macrosState.filter(m => m.id !== btn.getAttribute("data-macro-del"));
          await persistChatbotKnowledge("macros", macrosState);
          renderChatMacrosBar();
          renderChatbotTrainingUi();
          showBanner("Pre-reply removed.");
        });
      });
    }
  }

  function parseCsvRows(text) {
    const rows = []; let row = []; let cell = ""; let inQ = false;
    const clean = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQ) {
        if (ch === '"' && clean[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cell += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === "," || ch === "\t") { row.push(cell.trim()); cell = ""; }
      else if (ch === "\n") { row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = ""; }
      else cell += ch;
    }
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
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
      if (!window.XLSX) throw new Error("Excel parser unavailable offline. Save sheet as .csv and import.");
      const wb = window.XLSX.read(await file.arrayBuffer(), { type: "array" });
      const raw = window.XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      return raw.map(r => {
        const norm = {};
        Object.keys(r).forEach(k => { norm[String(k).trim().toLowerCase()] = String(r[k] ?? "").trim(); });
        return norm;
      });
    }
    return parseCsvRows(await file.text());
  }

  function pickCol(row, candidates) {
    for (const c of candidates) {
      for (const k of Object.keys(row)) {
        if (k === c || k.includes(c)) return String(row[k] || "").trim();
      }
    }
    return "";
  }

  // ==================== AUTH & EVENT WIRING ====================
  async function unlockCrm() {
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    if (logoutBtn) logoutBtn.classList.remove("hidden");
    if (refreshBtn) refreshBtn.classList.remove("hidden");
    if (mobileSidebarToggle) mobileSidebarToggle.classList.remove("hidden");
    refreshAuthUi();
    resetBlogEditor();
    await loadAllData();
    switchTab("analytics");
    clearInterval(syncTimer);
    syncTimer = setInterval(loadAllData, 5000);
  }

  async function lockCrm() {
    clearInterval(syncTimer);
    sessionStorage.removeItem(CRM_SESSION_KEY);
    if (isSupabaseMode() && sb) await sb.signOut();
    supabaseAuthed = false;
    if (wbGhToken) wbGhToken.value = "";
    dashboard.classList.add("hidden");
    loginSection.classList.remove("hidden");
    if (logoutBtn) logoutBtn.classList.add("hidden");
    if (refreshBtn) refreshBtn.classList.add("hidden");
    if (mobileSidebarToggle) mobileSidebarToggle.classList.add("hidden");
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
        if (sbStatusEl) { sbStatusEl.textContent = "Supabase saved! Sign in above with your Supabase admin email."; sbStatusEl.classList.remove("hidden"); }
        refreshAuthUi();
      } catch (err) {
        if (sbStatusEl) { sbStatusEl.textContent = err.message; sbStatusEl.classList.remove("hidden"); }
      }
    });
  }
  if (sbClearBtn) {
    sbClearBtn.addEventListener("click", () => {
      if (sb) sb.clearConfig();
      if (sbStatusEl) { sbStatusEl.textContent = "Disconnected Supabase; switched to local mode."; sbStatusEl.classList.remove("hidden"); }
      refreshAuthUi();
    });
  }

  // Analytics Events
  if (analyticsRangeEl) analyticsRangeEl.addEventListener("change", renderAnalyticsDashboard);
  if (toggleCustomizeAnalyticsBtn && analyticsCustomizePanel) {
    toggleCustomizeAnalyticsBtn.addEventListener("click", () => {
      analyticsCustomizePanel.classList.toggle("hidden");
      if (!analyticsCustomizePanel.classList.contains("hidden")) renderAnalyticsCustomizeToggles();
    });
  }
  if (resetAnalyticsLayoutBtn) {
    resetAnalyticsLayoutBtn.addEventListener("click", () => {
      saveJsonStorage(ANALYTICS_CFG_KEY, DEFAULT_ANALYTICS_WIDGETS.map(w => ({ ...w })));
      renderAnalyticsCustomizeToggles();
      renderAnalyticsDashboard();
      showBanner("Analytics panel layout reset to defaults.");
    });
  }
  if (openCustomMetricBtn && customMetricModal) {
    openCustomMetricBtn.addEventListener("click", () => { customMetricModal.classList.remove("hidden"); customMetricModal.classList.add("flex"); });
  }
  if (closeCustomMetricBtn && customMetricModal) {
    closeCustomMetricBtn.addEventListener("click", () => { customMetricModal.classList.add("hidden"); customMetricModal.classList.remove("flex"); });
  }
  if (customMetricForm) {
    customMetricForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("crmMetricTitle").value.trim();
      if (!title) return;
      const metric = {
        id: `met-${Date.now()}`,
        title,
        source: document.getElementById("crmMetricSource").value,
        status: document.getElementById("crmMetricStatus").value,
        service: document.getElementById("crmMetricService").value.trim(),
        city: document.getElementById("crmMetricCity").value.trim()
      };
      saveJsonStorage(CUSTOM_METRICS_KEY, [...getCustomMetrics(), metric]);
      customMetricForm.reset();
      customMetricModal.classList.add("hidden");
      customMetricModal.classList.remove("flex");
      renderAnalyticsDashboard();
      showBanner(`Custom metric "${title}" added to Analytics!`);
    });
  }

  // Support Online / Reply Events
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
      renderAnalyticsDashboard();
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
      const msg = { id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, sessionId: activeSessionId, sender: "support", senderName: agentName, message: text, createdAt: new Date().toISOString() };
      if (bridge) {
        const cur = bridge.getChatMessages(activeSessionId);
        bridge.saveChatMessages(activeSessionId, [...cur, msg]);
        bridge.saveChatSessions(bridge.getChatSessions().map(s => s.id === activeSessionId ? { ...s, status: "live_support", unreadAdmin: 0, lastMessage: text, lastMessageAt: msg.createdAt } : s));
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
      if (bridge) bridge.saveChatSessions(bridge.getChatSessions().map(s => s.id === activeSessionId ? { ...s, status: "closed", unreadAdmin: 0 } : s));
      if (isSupabaseMode() && supabaseAuthed) { try { await sb.updateChatSessionAdmin(activeSessionId, { status: "closed", unread_admin: 0 }); } catch (_) {} }
      await loadAllData();
      showBanner("Chat marked closed (transcript saved).");
    });
  }

  // Leads Events
  if (refreshBtn) refreshBtn.addEventListener("click", loadAllData);
  [leadSearchEl, sourceFilterEl, statusFilterEl].forEach(el => el && el.addEventListener("input", renderLeadsView));
  if (leadsViewKanbanBtn && leadsViewTableBtn) {
    leadsViewKanbanBtn.addEventListener("click", () => {
      leadsViewMode = "kanban";
      leadsViewKanbanBtn.className = "px-3 py-2 bg-amber-400 text-black font-semibold";
      leadsViewTableBtn.className = "px-3 py-2 bg-black text-amber-300 font-semibold";
      renderLeadsView();
    });
    leadsViewTableBtn.addEventListener("click", () => {
      leadsViewMode = "table";
      leadsViewTableBtn.className = "px-3 py-2 bg-amber-400 text-black font-semibold";
      leadsViewKanbanBtn.className = "px-3 py-2 bg-black text-amber-300 font-semibold";
      renderLeadsView();
    });
  }

  if (addLeadBtn && addLeadModal) addLeadBtn.addEventListener("click", () => { addLeadModal.classList.remove("hidden"); addLeadModal.classList.add("flex"); });
  if (closeAddModalBtn && addLeadModal) closeAddModalBtn.addEventListener("click", () => { addLeadModal.classList.add("hidden"); addLeadModal.classList.remove("flex"); });
  if (addLeadForm) {
    addLeadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const lead = { ...Object.fromEntries(new FormData(addLeadForm).entries()), source: "Manual", status: "New" };
      if (bridge) await bridge.recordLead(lead);
      if (isSupabaseMode() && supabaseAuthed) { try { await sb.upsertLead({ id: `lead-${Date.now()}`, ...lead }); } catch (_) {} }
      addLeadForm.reset();
      addLeadModal.classList.add("hidden");
      addLeadModal.classList.remove("flex");
      await loadAllData();
      showBanner("Lead added to CRM.");
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const headers = ["Date", "Source", "Status", "Name", "Phone", "Email", "Company", "Service", "City", "Notes"];
      const csvRows = [headers.join(","), ...leadsState.map(l => [l.createdAt || "", l.source || "", l.status || "", l.name || "", l.phone || "", l.email || "", l.company || "", l.service || "", l.city || "", l.notes || l.details || ""].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))];
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `M4M_CRM_Leads_${todayIso()}.csv`; a.click(); URL.revokeObjectURL(a.href);
    });
  }

  // Contacts Events
  [contactSearchEl, contactCityFilterEl].forEach(el => el && el.addEventListener("input", renderContactsTable));
  if (addContactBtn && contactModal) {
    addContactBtn.addEventListener("click", () => {
      if (contactModalHeading) contactModalHeading.textContent = "Add New Contact";
      if (contactEditId) contactEditId.value = "";
      if (contactForm) contactForm.reset();
      contactModal.classList.remove("hidden"); contactModal.classList.add("flex");
    });
  }
  if (closeContactModalBtn && contactModal) closeContactModalBtn.addEventListener("click", () => { contactModal.classList.add("hidden"); contactModal.classList.remove("flex"); });
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = contactEditId ? contactEditId.value.trim() : "";
      const record = {
        id: editId || `ct-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: contactNameInput.value.trim(),
        phone: contactPhoneInput.value.trim(),
        email: contactEmailInput.value.trim(),
        company: contactCompanyInput.value.trim(),
        city: contactCityInput.value.trim(),
        role: contactRoleInput.value.trim(),
        tags: contactTagsInput.value.trim(),
        notes: contactNotesInput.value.trim(),
        source: "Manual",
        updatedAt: new Date().toISOString()
      };
      manualContactsState = editId
        ? manualContactsState.map(c => c.id === editId ? record : c)
        : [record, ...manualContactsState];
      saveJsonStorage(CONTACTS_KEY, manualContactsState);
      if (isSupabaseMode() && supabaseAuthed && typeof sb.upsertContact === "function") {
        try { await sb.upsertContact(record); } catch (_) {}
      }
      contactModal.classList.add("hidden"); contactModal.classList.remove("flex");
      updateSidebarBadges();
      renderContactsTable();
      renderAnalyticsDashboard();
      showBanner("Contact saved to CRM Directory!");
    });
  }
  if (exportContactsBtn) {
    exportContactsBtn.addEventListener("click", () => {
      const contacts = getMergedContacts();
      const headers = ["Name", "Role", "Company", "City", "Phone", "Email", "Tags", "Source", "Leads", "Chats", "Notes"];
      const rows = [headers.join(","), ...contacts.map(c => [c.name, c.role, c.company, c.city, c.phone, c.email, c.tags, c.source, c.leadCount, c.chatCount, c.notes].map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(","))];
      const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `M4M_CRM_Contacts_${todayIso()}.csv`; a.click(); URL.revokeObjectURL(a.href);
    });
  }

  // Appointments Events
  [apptSearchEl, apptStatusFilterEl, apptTimeFilterEl].forEach(el => el && el.addEventListener("input", renderAppointmentsView));
  if (addApptBtn) addApptBtn.addEventListener("click", () => openAppointmentModal());
  if (closeApptModalBtn && apptModal) {
    closeApptModalBtn.addEventListener("click", () => {
      apptModal.classList.add("hidden");
      apptModal.classList.remove("flex");
    });
  }
  if (apptLinkSelect) {
    apptLinkSelect.addEventListener("change", () => {
      const idx = apptLinkSelect.value;
      if (idx === "") return;
      const list = getMergedContacts();
      const chosen = list[Number(idx)];
      if (!chosen) return;
      if (apptClientNameInput) apptClientNameInput.value = chosen.name || "";
      if (apptCompanyInput) apptCompanyInput.value = chosen.company || "";
      if (apptPhoneInput) apptPhoneInput.value = chosen.phone || "";
      if (apptEmailInput) apptEmailInput.value = chosen.email || "";
      if (apptLocationInput && !apptLocationInput.value) apptLocationInput.value = chosen.city || "";
      if (apptTitleInput && !apptTitleInput.value) apptTitleInput.value = `Client Consultation — ${chosen.name}`;
    });
  }
  if (apptForm) {
    apptForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = apptEditId ? apptEditId.value.trim() : "";
      const record = {
        id: editId || `appt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: apptTitleInput.value.trim(),
        meetingType: apptTypeInput ? apptTypeInput.value : "Site Recce",
        clientName: apptClientNameInput.value.trim(),
        company: apptCompanyInput ? apptCompanyInput.value.trim() : "",
        phone: apptPhoneInput.value.trim(),
        email: apptEmailInput ? apptEmailInput.value.trim() : "",
        date: apptDateInput.value,
        time: apptTimeInput.value,
        status: apptStatusInput ? apptStatusInput.value : "Scheduled",
        assignedTo: apptAssigneeInput ? apptAssigneeInput.value : "Shikha Sharma",
        location: apptLocationInput ? apptLocationInput.value.trim() : "",
        leadId: apptLeadId ? apptLeadId.value.trim() : "",
        notes: apptNotesInput ? apptNotesInput.value.trim() : "",
        updatedAt: new Date().toISOString()
      };
      appointmentsState = editId
        ? appointmentsState.map(x => x.id === editId ? record : x)
        : [record, ...appointmentsState];
      saveJsonStorage(APPOINTMENTS_KEY, appointmentsState);
      if (isSupabaseMode() && supabaseAuthed && typeof sb.upsertAppointment === "function") {
        try { await sb.upsertAppointment(record); } catch (err) { showBanner(err.message, true); }
      }
      apptModal.classList.add("hidden");
      apptModal.classList.remove("flex");
      updateSidebarBadges();
      renderAppointmentsView();
      renderAnalyticsDashboard();
      showBanner(editId ? "Appointment updated!" : "Appointment scheduled in CRM!");
    });
  }

  // Blog & SEO Studio Events (Workbench Merged)
  if (chatFilterEl) chatFilterEl.addEventListener("change", renderChatSessionsList);
  [blogSearchEl, blogStatusFilterEl].forEach(el => el && el.addEventListener("input", renderBlogsTable));
  if (toggleBlogEditorBtn && blogComposerBox) {
    toggleBlogEditorBtn.addEventListener("click", () => {
      const opening = blogComposerBox.classList.contains("hidden");
      blogComposerBox.classList.toggle("hidden");
      if (opening && !wbEditId.value) resetBlogEditor();
    });
  }
  if (closeBlogEditorBtn && blogComposerBox) closeBlogEditorBtn.addEventListener("click", () => blogComposerBox.classList.add("hidden"));
  if (wbResetFormBtn) wbResetFormBtn.addEventListener("click", resetBlogEditor);

  if (wbTitle) {
    wbTitle.addEventListener("input", () => {
      if (!slugManuallyEdited && wbSlug && engine) wbSlug.value = engine.slugify(wbTitle.value);
      if (wbCoverAlt && !wbCoverAlt.value.trim()) wbCoverAlt.placeholder = `${wbTitle.value.trim()} — Media 4 Masscomm`;
      checkSlugAvailability();
    });
  }
  if (wbSlug) {
    wbSlug.addEventListener("input", () => { slugManuallyEdited = true; checkSlugAvailability(); });
    wbSlug.addEventListener("blur", () => { if (engine) wbSlug.value = engine.slugify(wbSlug.value); checkSlugAvailability(); });
  }
  if (wbCanonicalUrl) wbCanonicalUrl.addEventListener("input", () => { canonicalManuallyEdited = Boolean(wbCanonicalUrl.value.trim()); });
  if (wbSeoTitle) wbSeoTitle.addEventListener("input", () => updateCharCounter(wbSeoTitle, wbSeoTitleCount, 40, 60));
  if (wbSeoDesc) wbSeoDesc.addEventListener("input", () => updateCharCounter(wbSeoDesc, wbSeoDescCount, 110, 160));
  if (wbAutoSeoBtn) {
    wbAutoSeoBtn.addEventListener("click", () => {
      const t = (wbTitle.value || "").trim();
      const ex = (wbExcerpt.value || "").trim();
      if (t) wbSeoTitle.value = (t.length + 6 <= 60) ? `${t} | M4M` : t.slice(0, 60).trim();
      if (ex) wbSeoDesc.value = ex.length <= 158 ? ex : `${ex.slice(0, 155).trim()}...`;
      if (wbCoverAlt && !wbCoverAlt.value.trim() && t) wbCoverAlt.value = `${t} — Media 4 Masscomm Pvt. Ltd.`;
      updateCharCounter(wbSeoTitle, wbSeoTitleCount, 40, 60);
      updateCharCounter(wbSeoDesc, wbSeoDescCount, 110, 160);
      checkSlugAvailability();
    });
  }
  document.querySelectorAll(".wb-md-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!wbContent) return;
      const snippet = (btn.getAttribute("data-md-snippet") || "").replace(/\\n/g, "\n");
      const start = wbContent.selectionStart || 0;
      const end = wbContent.selectionEnd || 0;
      wbContent.value = `${wbContent.value.slice(0, start)}${snippet}${wbContent.value.slice(end)}`;
      wbContent.focus();
      wbContent.selectionStart = wbContent.selectionEnd = start + snippet.length;
      renderSplitPreview();
    });
  });
  if (wbContent) wbContent.addEventListener("input", renderSplitPreview);
  if (wbToggleSplitPreviewBtn && wbSplitPreviewBox) wbToggleSplitPreviewBtn.addEventListener("click", () => { wbSplitPreviewBox.classList.toggle("hidden"); renderSplitPreview(); });
  if (wbLivePreviewBtn) wbLivePreviewBtn.addEventListener("click", () => { if (typeof window.openBlogReaderModal === "function") window.openBlogReaderModal(collectBlogFormRecord(wbStatus.value || "draft")); });
  if (wbCoverPreset && wbCover) wbCoverPreset.addEventListener("change", () => { if (wbCoverPreset.value) wbCover.value = wbCoverPreset.value; });
  if (wbCoverUpload && wbCover) {
    wbCoverUpload.addEventListener("change", () => {
      const file = wbCoverUpload.files && wbCoverUpload.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, 900 / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          if (isSupabaseMode() && supabaseAuthed && canvas.toBlob) {
            canvas.toBlob(async (blob) => {
              if (!blob) return;
              try {
                wbCover.value = await sb.uploadImage(blob, file.name.replace(/\.[^.]+$/, ".webp"));
                showBanner("Uploaded cover image to Supabase Storage!");
              } catch (err) {
                wbCover.value = canvas.toDataURL("image/webp", 0.82);
              }
            }, "image/webp", 0.82);
          } else {
            wbCover.value = canvas.toDataURL("image/webp", 0.82);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function persistBlogPost(forcedStatus) {
    if (!checkSlugAvailability()) { showBanner("Duplicate or empty URL slug!", true); wbSlug && wbSlug.focus(); return; }
    const existingId = wbEditId.value.trim();
    const oldSlug = wbOriginalSlug ? wbOriginalSlug.value.trim() : "";
    const record = collectBlogFormRecord(forcedStatus);
    const redirectObj = existingId && oldSlug && oldSlug !== record.slug && record.status === "published"
      ? { fromSlug: oldSlug, toSlug: record.slug }
      : null;

    if (isSupabaseMode() && supabaseAuthed) {
      try { await sb.upsertPost(record, redirectObj); }
      catch (err) { showBanner(`Supabase save failed: ${err.message}`, true); return; }
    }

    if (existingId) {
      blogsState = blogsState.map(p => p.id === existingId ? record : p);
      if (redirectObj) saveRedirectsSafe([...getRedirectsSafe().filter(r => r.fromSlug !== oldSlug), redirectObj]);
      showBanner(`Updated "${record.title}" (${record.status}).`);
    } else {
      blogsState = [record, ...blogsState];
      showBanner(record.status === "draft" ? `Saved draft "${record.title}".` : `Published "${record.title}"!`);
    }
    saveBlogsSafe(blogsState);
    resetBlogEditor();
    updateSidebarBadges();
    renderAnalyticsDashboard();
    renderBlogsTable();
  }

  if (wbSaveDraftBtn) wbSaveDraftBtn.addEventListener("click", () => { if (!wbTitle.value.trim()) { showBanner("Enter a Blog Title first.", true); return; } persistBlogPost("draft"); });
  if (wbPostForm) wbPostForm.addEventListener("submit", (e) => { e.preventDefault(); persistBlogPost(wbStatus.value || "published"); });

  if (wbDownloadZipBtn && engine) {
    wbDownloadZipBtn.addEventListener("click", () => {
      const files = engine.buildPublishPackageFiles(blogsState, getRedirectsSafe());
      const blob = new Blob([engine.buildZipBytes(files)], { type: "application/zip" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `media4masscomm-blog-package-${todayIso()}.zip`; a.click(); URL.revokeObjectURL(a.href);
      showBanner(`Downloaded ZIP package (${files.length} files: static HTML, sitemap, robots & blog-data.js).`);
    });
  }
  if (wbDownloadDataBtn && engine) {
    wbDownloadDataBtn.addEventListener("click", () => {
      const blob = new Blob([engine.generateBlogDataJs(blogsState)], { type: "application/javascript;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "blog-data.js"; a.click(); URL.revokeObjectURL(a.href);
    });
  }
  if (wbCopyDataBtn && engine) {
    wbCopyDataBtn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(engine.generateBlogDataJs(blogsState)); showBanner("blog-data.js copied to clipboard!"); } catch (_) {}
    });
  }
  if (wbSeedSupabaseBtn && engine) {
    wbSeedSupabaseBtn.addEventListener("click", async () => {
      if (!(isSupabaseMode() && supabaseAuthed)) { showBanner("Connect Supabase Admin first.", true); return; }
      try { await sb.seedPosts(blogsState.map(engine.normalizePost)); await loadAllData(); showBanner(`Seeded ${blogsState.length} posts into Supabase!`); } catch (err) { showBanner(err.message, true); }
    });
  }
  if (wbResetDefaultsBtn) {
    wbResetDefaultsBtn.addEventListener("click", async () => {
      if (!confirm("Reset browser blog edits back to default published posts?")) return;
      localStorage.removeItem("m4m_blog_posts_v1");
      localStorage.removeItem("m4m_blog_redirects_v1");
      await loadAllData();
      resetBlogEditor();
      showBanner("Reset to repository default posts.");
    });
  }
  if (wbPushGithubBtn && engine) {
    wbPushGithubBtn.addEventListener("click", async () => {
      const repo = (wbGhRepo ? wbGhRepo.value : "mrbanarasi/Media4Masscomm").trim();
      const branch = (wbGhBranch ? wbGhBranch.value : "main").trim() || "main";
      const token = (wbGhToken ? wbGhToken.value : "").trim();
      if (!token) { alert("Paste your GitHub Personal Access Token (RAM-only — never stored)."); return; }
      const setProg = (m) => { if (wbGhStatus) { wbGhStatus.classList.remove("hidden"); wbGhStatus.textContent = m; } };
      const ghFetch = async (url, opts = {}) => {
        const res = await fetch(url, { ...opts, headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", ...(opts.headers || {}) } });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      };
      wbPushGithubBtn.disabled = true;
      setProg("1/5 Connecting to GitHub...");
      try {
        const baseApi = `https://api.github.com/repos/${repo}`;
        const refData = await ghFetch(`${baseApi}/git/ref/heads/${encodeURIComponent(branch)}`);
        const commitData = await ghFetch(`${baseApi}/git/commits/${refData.object.sha}`);
        const treeData = await ghFetch(`${baseApi}/git/trees/${commitData.tree.sha}?recursive=1`);
        const pkgFiles = engine.buildPublishPackageFiles(blogsState, getRedirectsSafe());
        const newPathsSet = new Set(pkgFiles.map(f => f.path));
        const deletions = (treeData.tree || []).filter(i => /^asset\/blog\/[^/]+\/index\.html$/i.test(i.path) && !newPathsSet.has(i.path)).map(i => ({ path: i.path, mode: "100644", type: "blob", sha: null }));
        const treeEntries = [];
        for (let i = 0; i < pkgFiles.length; i++) {
          setProg(`3/5 Uploading (${i + 1}/${pkgFiles.length}): ${pkgFiles[i].path}`);
          const b = await ghFetch(`${baseApi}/git/blobs`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: pkgFiles[i].content, encoding: "utf-8" }) });
          treeEntries.push({ path: pkgFiles[i].path, mode: "100644", type: "blob", sha: b.sha });
        }
        setProg("4/5 Creating commit...");
        const newTree = await ghFetch(`${baseApi}/git/trees`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ base_tree: commitData.tree.sha, tree: [...treeEntries, ...deletions] }) });
        const newCommit = await ghFetch(`${baseApi}/git/commits`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: `Publish blog updates (${pkgFiles.length} files) via M4M CRM`, tree: newTree.sha, parents: [refData.object.sha] }) });
        const updated = await ghFetch(`${baseApi}/git/refs/heads/${encodeURIComponent(branch)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sha: newCommit.sha, force: false }) });
        setProg(`Success! Confirmed commit ${updated.object.sha.slice(0, 7)} on ${branch}.`);
        showBanner("GitHub commit confirmed!");
      } catch (err) {
        setProg(`Failed: ${err.message}`);
        showBanner(`GitHub push failed: ${err.message}`, true);
      } finally {
        wbPushGithubBtn.disabled = false;
      }
    });
  }

  if (rebuildBtn) {
    rebuildBtn.addEventListener("click", async () => {
      if (!(isSupabaseMode() && supabaseAuthed)) { showBanner("Connect Supabase Admin first or use Download ZIP / Push to GitHub.", true); return; }
      rebuildBtn.disabled = true;
      try { await sb.triggerRebuild(); showBanner("GitHub Actions static rebuild dispatched!"); } catch (err) { showBanner(err.message, true); } finally { rebuildBtn.disabled = false; }
    });
  }

  if (copySnippetBtn && snippetPre) {
    copySnippetBtn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(snippetPre.textContent); showBanner("Config snippet copied!"); } catch (_) {} });
  }

  // Chatbot Training Events
  if (botAvatarInput && botAvatarPreview) botAvatarInput.addEventListener("input", () => { botAvatarPreview.src = botAvatarInput.value.trim() || "img/chatbots.webp"; });
  if (botConfigForm) {
    botConfigForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      botConfigState = {
        botName: (botNameInput.value || "").trim() || "Anuj",
        botRole: (botRoleInput.value || "").trim() || "Event & Branding Specialist",
        avatarPath: (botAvatarInput.value || "").trim() || "img/chatbots.webp",
        welcomeEn: botWelcomeEn.value.trim(),
        welcomeHi: botWelcomeHi.value.trim(),
        readBlogs: botReadBlogsChk.checked,
        autoHinglish: botAutoHinglishChk.checked
      };
      await persistChatbotKnowledge("config", botConfigState);
      renderChatbotTrainingUi();
      showBanner("Chatbot settings saved!");
    });
  }
  if (botSimForm && window.M4MChatbotEngine) {
    botSimForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = (botSimInput.value || "").trim();
      if (!q) return;
      botSimOutput.textContent = "Thinking...";
      const res = await window.M4MChatbotEngine.generateReply(q, { previousMessages: [], visitorProfile: {}, prevLang: "en" });
      if (botSimMeta) { botSimMeta.textContent = `Language: ${res.lang === "hi" ? "Hinglish" : "English"} • Source: ${res.sourceType} (${res.sourceTitle})`; botSimMeta.classList.remove("hidden"); }
      botSimOutput.textContent = res.reply;
    });
  }
  if (qaForm) {
    qaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = qaEditId ? qaEditId.value.trim() : "";
      const item = { id: editId || `qa-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, question: qaQuestion.value.trim(), keywords: qaKeywords.value.trim(), category: qaCategory.value.trim() || "General", answerEn: qaAnswerEn.value.trim(), answerHi: qaAnswerHi.value.trim(), link: qaLink.value.trim() };
      qaState = editId ? qaState.map(x => x.id === editId ? item : x) : [item, ...qaState];
      await persistChatbotKnowledge("qa", qaState);
      qaForm.reset(); if (qaEditId) qaEditId.value = ""; if (qaCategory) qaCategory.value = "General"; if (qaCancelEditBtn) qaCancelEditBtn.classList.add("hidden");
      renderChatbotTrainingUi(); renderAnalyticsDashboard(); showBanner("Q&A saved!");
    });
  }
  if (qaCancelEditBtn) qaCancelEditBtn.addEventListener("click", () => { qaForm && qaForm.reset(); if (qaEditId) qaEditId.value = ""; qaCancelEditBtn.classList.add("hidden"); });
  if (qaFileInput) {
    qaFileInput.addEventListener("change", async () => {
      const file = qaFileInput.files && qaFileInput.files[0]; if (!file) return;
      try {
        const rows = await readSpreadsheetOrCsvFile(file);
        const imported = [];
        rows.forEach((r, idx) => {
          const question = pickCol(r, ["question", "query", "sawaal", "intent"]);
          const answerEn = pickCol(r, ["answer_en", "english", "answer"]);
          const answerHi = pickCol(r, ["answer_hi", "hinglish", "hindi"]);
          if (question && (answerEn || answerHi)) imported.push({ id: `qa-imp-${Date.now()}-${idx}`, question, keywords: pickCol(r, ["keywords", "tags"]), category: pickCol(r, ["category"]) || "Imported", answerEn: answerEn || answerHi, answerHi, link: pickCol(r, ["link", "url"]) });
        });
        if (!imported.length) showBanner("No valid Q&A rows found.", true);
        else { qaState = [...imported, ...qaState]; await persistChatbotKnowledge("qa", qaState); renderChatbotTrainingUi(); renderAnalyticsDashboard(); showBanner(`Imported ${imported.length} Q&As!`); }
      } catch (err) { showBanner(err.message, true); } finally { qaFileInput.value = ""; }
    });
  }
  if (downloadQaTemplateBtn) {
    downloadQaTemplateBtn.addEventListener("click", () => {
      const sample = [["Question", "Keywords", "Category", "Answer_EN", "Answer_HI", "Link"], ["What is the minimum lead time for exhibition stall fabrication?", "exhibition, stall, booth, timeline", "Exhibition", "We recommend 10 to 15 days for custom 3D wooden stalls.", "Custom 3D stall ke liye 10 se 15 din best rehta hai.", "service.html"]];
      const csv = sample.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" })); a.download = "Anuj_Chatbot_QA_Template.csv"; a.click();
    });
  }
  if (exportQaCsvBtn) {
    exportQaCsvBtn.addEventListener("click", () => {
      const rows = [["Question", "Keywords", "Category", "Answer_EN", "Answer_HI", "Link"], ...qaState.map(q => [q.question, q.keywords, q.category, q.answerEn, q.answerHi, q.link])];
      const csv = rows.map(r => r.map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" })); a.download = `M4M_Anuj_QA_${todayIso()}.csv`; a.click();
    });
  }
  if (resetQaDefaultsBtn && bridge && typeof bridge.resetChatbotQaDefaults === "function") {
    resetQaDefaultsBtn.addEventListener("click", async () => {
      if (!confirm("Restore default pre-built Media 4 Masscomm Q&As?")) return;
      qaState = bridge.resetChatbotQaDefaults();
      await persistChatbotKnowledge("qa", qaState);
      renderChatbotTrainingUi(); renderAnalyticsDashboard(); showBanner(`Restored ${qaState.length} default Q&As!`);
    });
  }
  if (articleForm) {
    articleForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = articleEditId ? articleEditId.value.trim() : "";
      const art = { id: editId || `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: articleTitle.value.trim(), keywords: articleKeywords.value.trim(), url: articleUrl.value.trim(), content: articleContent.value.trim() };
      articlesState = editId ? articlesState.map(x => x.id === editId ? art : x) : [art, ...articlesState];
      await persistChatbotKnowledge("articles", articlesState);
      articleForm.reset(); if (articleEditId) articleEditId.value = ""; if (articleCancelEditBtn) articleCancelEditBtn.classList.add("hidden");
      renderChatbotTrainingUi(); renderAnalyticsDashboard(); showBanner("Training article saved!");
    });
  }
  if (articleCancelEditBtn) articleCancelEditBtn.addEventListener("click", () => { articleForm && articleForm.reset(); if (articleEditId) articleEditId.value = ""; articleCancelEditBtn.classList.add("hidden"); });
  if (articleFileInput) {
    articleFileInput.addEventListener("change", async () => {
      const file = articleFileInput.files && articleFileInput.files[0]; if (!file) return;
      try {
        const fname = (file.name || "").toLowerCase(); const imported = [];
        if (fname.endsWith(".txt") || fname.endsWith(".md")) {
          const text = (await file.text()).trim();
          imported.push({ id: `art-imp-${Date.now()}`, title: text.split("\n")[0].replace(/^#+\s*/, "").trim() || file.name, keywords: fname.replace(/\.(txt|md)$/i, ""), url: "", content: text });
        } else {
          const rows = await readSpreadsheetOrCsvFile(file);
          rows.forEach((r, idx) => {
            const title = pickCol(r, ["title", "heading", "topic"]); const content = pickCol(r, ["content", "body", "text", "description"]);
            if (title && content) imported.push({ id: `art-imp-${Date.now()}-${idx}`, title, keywords: pickCol(r, ["keywords", "tags"]), url: pickCol(r, ["url", "link"]), content });
          });
        }
        if (!imported.length) showBanner("No valid articles found.", true);
        else { articlesState = [...imported, ...articlesState]; await persistChatbotKnowledge("articles", articlesState); renderChatbotTrainingUi(); renderAnalyticsDashboard(); showBanner(`Imported ${imported.length} article(s)!`); }
      } catch (err) { showBanner(err.message, true); } finally { articleFileInput.value = ""; }
    });
  }
  if (macroForm) {
    macroForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const label = macroLabelInput.value.trim(); const text = macroTextInput.value.trim();
      if (!label || !text) return;
      macrosState = [...macrosState, { id: `mac-${Date.now()}`, label, text }];
      await persistChatbotKnowledge("macros", macrosState);
      macroForm.reset(); renderChatMacrosBar(); renderChatbotTrainingUi(); showBanner("Pre-reply template added!");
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
      if (sess) { supabaseAuthed = true; await unlockCrm(); }
    } else if (sessionStorage.getItem(CRM_SESSION_KEY) === CRM_PASS_HASH) {
      await unlockCrm();
    }
  })();
});
