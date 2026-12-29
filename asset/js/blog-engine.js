// Media 4 Masscomm Pvt. Ltd. — SEO Blog Engine, Markdown Renderer, Static HTML & ZIP Builder
(function (root) {
  "use strict";

  const SITE_BASE_URL = "https://mrbanarasi.github.io/Media4Masscomm";
  const PUBLISHER_NAME = "Media 4 Masscomm Pvt. Ltd.";
  const PUBLISHER_LOGO = `${SITE_BASE_URL}/asset/img/logo.webp`;
  const DEFAULT_COVER = "img/portfolio/main/256.jpg";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeXml(str) {
    return escapeHtml(str);
  }

  function sanitizeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "#";
    if (/^(https?:|mailto:|tel:|\/|#|\.{1,2}\/|img\/|asset\/|data:image\/)/i.test(raw)) {
      return raw;
    }
    return "#";
  }

  function slugify(input) {
    return String(input || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function getBlogUrl(slug) {
    const clean = slugify(slug);
    return `${SITE_BASE_URL}/asset/blog/${clean}/`;
  }

  function toAbsoluteAssetUrl(pathOrUrl) {
    const raw = String(pathOrUrl || DEFAULT_COVER).trim();
    if (/^https?:\/\//i.test(raw) || /^data:/i.test(raw)) return raw;
    const cleaned = raw.replace(/^\/+/, "");
    if (cleaned.startsWith("asset/")) return `${SITE_BASE_URL}/${encodeURI(cleaned)}`;
    return `${SITE_BASE_URL}/asset/${encodeURI(cleaned)}`;
  }

  function toRelativeAssetUrl(pathOrUrl, assetPrefix = "../../") {
    const raw = String(pathOrUrl || DEFAULT_COVER).trim();
    if (/^https?:\/\//i.test(raw) || /^data:/i.test(raw)) return raw;
    const cleaned = raw.replace(/^\/+/, "").replace(/^asset\//i, "");
    return `${assetPrefix}${encodeURI(cleaned)}`;
  }

  function toDepth2RelativeUrl(pathOrUrl) {
    return toRelativeAssetUrl(pathOrUrl, "../../");
  }

  function renderBlogCardHtml(rawPost, opts = {}) {
    const post = normalizePost(rawPost);
    const assetPrefix = opts.assetPrefix !== undefined ? opts.assetPrefix : "asset/";
    const blogBase = opts.blogBase !== undefined ? opts.blogBase : "asset/blog/";
    const href = `${blogBase}${post.slug}/`;
    const coverSrc = toRelativeAssetUrl(post.coverImage, assetPrefix);

    return `
      <article class="bg-zinc-900/75 border gold-border rounded-2xl overflow-hidden flex flex-col justify-between gold-glow hover:border-amber-400 transition">
        <div>
          <a href="${escapeHtml(href)}" class="block aspect-[16/10] w-full overflow-hidden bg-black border-b gold-border">
            <img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(post.coverAlt || post.title)}" loading="lazy" decoding="async"
              class="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </a>
          <div class="p-6">
            <div class="flex items-center justify-between gap-2 text-[11px] mb-3">
              <span class="px-3 py-1 rounded-full bg-amber-400/15 border gold-border text-amber-300 font-semibold">${escapeHtml(post.category)}</span>
              <span class="text-zinc-400">${escapeHtml(post.date)}</span>
            </div>
            <h3 class="font-display text-lg font-bold text-white leading-snug mb-2">
              <a href="${escapeHtml(href)}" class="text-left hover:text-amber-300 transition">
                ${escapeHtml(post.title)}
              </a>
            </h3>
            <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
              ${escapeHtml(post.excerpt)}
            </p>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2 flex items-center justify-between">
          <span class="text-xs text-zinc-500">${escapeHtml(post.readTime || "4 min read")}</span>
          <a href="${escapeHtml(href)}" class="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4">
            Read Article →
          </a>
        </div>
      </article>
    `;
  }

  function renderInlineMarkdown(text) {
    let out = escapeHtml(text);
    // Links: [label](url)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const safe = escapeHtml(sanitizeUrl(url));
      const isExternal = /^https?:\/\//i.test(safe) && !safe.startsWith(SITE_BASE_URL);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${safe}"${attrs} class="text-amber-300 hover:text-amber-200 underline underline-offset-4">${label}</a>`;
    });
    // Bold: **text**
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
    // Italic: *text*
    out = out.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em class="text-zinc-200 italic">$2</em>');
    // Inline code: `code`
    out = out.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-amber-300 text-xs">$1</code>');
    return out;
  }

  function renderMarkdown(rawContent, opts = {}) {
    const imageBasePrefix = opts.imagePrefix != null ? opts.imagePrefix : "../../";
    const resolveMdImg = (src) => {
      const clean = String(src || "").trim();
      if (/^(https?:)?\/\//i.test(clean) || /^data:/i.test(clean) || clean.startsWith("../")) {
        return encodeURI(clean);
      }
      return `${imageBasePrefix}${encodeURI(clean.replace(/^\/+/, "").replace(/^asset\//i, ""))}`;
    };

    const lines = String(rawContent || "").replace(/\r\n/g, "\n").split("\n");
    const blocks = [];
    let ulItems = [];
    let olItems = [];
    let quoteLines = [];
    let tableRows = [];

    const flushUl = () => {
      if (!ulItems.length) return;
      blocks.push(`<ul class="list-disc pl-6 space-y-2 text-zinc-300 text-sm sm:text-base my-4">${ulItems.join("")}</ul>`);
      ulItems = [];
    };

    const flushOl = () => {
      if (!olItems.length) return;
      blocks.push(`<ol class="list-decimal pl-6 space-y-2 text-zinc-300 text-sm sm:text-base my-4">${olItems.join("")}</ol>`);
      olItems = [];
    };

    const flushQuote = () => {
      if (!quoteLines.length) return;
      blocks.push(`<blockquote class="border-l-4 border-amber-400 bg-zinc-900/60 px-5 py-4 rounded-r-xl italic text-zinc-200 text-sm sm:text-base my-6">${quoteLines.map(renderInlineMarkdown).join("<br/>")}</blockquote>`);
      quoteLines = [];
    };

    const flushTable = () => {
      if (!tableRows.length) return;
      const parseCells = (row) => row.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
      const header = parseCells(tableRows[0]);
      const isSeparator = tableRows.length > 1 && /^[\s|:-]+$/.test(tableRows[1]);
      const bodyRows = tableRows.slice(isSeparator ? 2 : 1).map(parseCells);

      const thead = `<thead class="bg-zinc-900 text-amber-300"><tr>${header.map(h => `<th class="px-4 py-3 text-left text-xs uppercase tracking-wider font-semibold border-b gold-border">${renderInlineMarkdown(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${bodyRows.map(r => `<tr class="border-b border-zinc-800/80 hover:bg-zinc-900/40">${r.map(c => `<td class="px-4 py-3 text-sm text-zinc-300">${renderInlineMarkdown(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
      blocks.push(`<div class="overflow-x-auto my-6 rounded-xl border gold-border"><table class="w-full border-collapse bg-zinc-950/80">${thead}${tbody}</table></div>`);
      tableRows = [];
    };

    const flushAll = () => {
      flushUl();
      flushOl();
      flushQuote();
      flushTable();
    };

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushAll();
        return;
      }

      if (/^\|.*\|$/.test(trimmed)) {
        flushUl();
        flushOl();
        flushQuote();
        tableRows.push(trimmed);
        return;
      } else {
        flushTable();
      }

      if (trimmed.startsWith("> ")) {
        flushUl();
        flushOl();
        quoteLines.push(trimmed.slice(2));
        return;
      } else {
        flushQuote();
      }

      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        flushAll();
        const alt = escapeHtml(imgMatch[1] || "Media 4 Masscomm project photo");
        const src = escapeHtml(resolveMdImg(imgMatch[2]));
        blocks.push(`<figure class="my-6 rounded-2xl overflow-hidden border gold-border bg-zinc-900"><img src="${src}" alt="${alt}" loading="lazy" decoding="async" class="w-full h-auto object-cover" /><figcaption class="px-4 py-2.5 text-xs text-zinc-400 border-t border-zinc-800">${alt}</figcaption></figure>`);
        return;
      }

      if (trimmed.startsWith("### ")) {
        flushAll();
        blocks.push(`<h3 class="font-display text-lg sm:text-xl font-semibold text-amber-200 mt-6 mb-2">${renderInlineMarkdown(trimmed.slice(4))}</h3>`);
        return;
      }
      if (trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
        flushAll();
        const txt = trimmed.startsWith("## ") ? trimmed.slice(3) : trimmed.slice(2);
        blocks.push(`<h2 class="font-display text-xl sm:text-2xl font-bold text-amber-300 mt-8 mb-3">${renderInlineMarkdown(txt)}</h2>`);
        return;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        flushOl();
        ulItems.push(`<li>${renderInlineMarkdown(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
        return;
      }

      const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
      if (olMatch) {
        flushUl();
        olItems.push(`<li>${renderInlineMarkdown(olMatch[1])}</li>`);
        return;
      }

      flushAll();
      blocks.push(`<p class="text-zinc-300 text-sm sm:text-base leading-relaxed mb-4">${renderInlineMarkdown(trimmed)}</p>`);
    });

    flushAll();
    return blocks.join("\n");
  }

  function extractFaqItems(rawContent) {
    const lines = String(rawContent || "").replace(/\r\n/g, "\n").split("\n");
    let inFaq = false;
    let currentQ = null;
    let currentA = [];
    const faqs = [];

    const pushCurrent = () => {
      if (currentQ && currentA.length) {
        faqs.push({ question: currentQ.trim(), answer: currentA.join(" ").trim() });
      }
      currentQ = null;
      currentA = [];
    };

    for (const line of lines) {
      const t = line.trim();
      if (/^##\s+/i.test(t)) {
        pushCurrent();
        inFaq = /faq|frequently asked/i.test(t);
        continue;
      }
      if (!inFaq) continue;
      if (/^###\s+/.test(t)) {
        pushCurrent();
        currentQ = t.replace(/^###\s+/, "");
      } else if (currentQ && t && !t.startsWith("![")) {
        currentA.push(t.replace(/^[-*]\s+/, "").replace(/\*\*([^*]+)\*\*/g, "$1"));
      }
    }
    pushCurrent();
    return faqs;
  }

  function normalizePost(raw) {
    const title = String(raw.title || "").trim();
    const slug = slugify(raw.slug || title) || `post-${Date.now()}`;
    const excerpt = String(raw.excerpt || "").trim();
    const date = String(raw.date || new Date().toISOString().slice(0, 10)).trim();
    const updatedDate = String(raw.updatedDate || date).trim();
    const canonicalUrl = String(raw.canonicalUrl || "").trim() || getBlogUrl(slug);
    const coverImage = String(raw.coverImage || DEFAULT_COVER).trim();

    return {
      id: String(raw.id || slug),
      slug,
      status: raw.status === "draft" ? "draft" : "published",
      title,
      category: String(raw.category || "Real Estate Events").trim(),
      author: String(raw.author || "Media 4 Masscomm Editorial").trim(),
      date,
      updatedDate,
      readTime: String(raw.readTime || "4 min read").trim(),
      coverImage,
      coverAlt: String(raw.coverAlt || title || "Media 4 Masscomm project showcase").trim(),
      excerpt,
      content: String(raw.content || "").trim(),
      seoTitle: String(raw.seoTitle || `${title} | Media 4 Masscomm Pvt. Ltd.`).trim(),
      seoDescription: String(raw.seoDescription || excerpt).trim(),
      focusKeyword: String(raw.focusKeyword || "").trim(),
      secondaryKeywords: String(raw.secondaryKeywords || "").trim(),
      canonicalUrl,
      ogTitle: String(raw.ogTitle || raw.seoTitle || title).trim(),
      ogDescription: String(raw.ogDescription || raw.seoDescription || excerpt).trim(),
      ogImage: String(raw.ogImage || coverImage).trim(),
      robots: raw.robots === "noindex, nofollow" ? "noindex, nofollow" : "index, follow, max-image-preview:large"
    };
  }

  function buildStaticHeaderHtml() {
    return `<header class="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-md border-b gold-border">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
    <a href="../../../index.html" data-page-link="index.html" class="flex items-center shrink-0">
      <img src="../../img/logo.webp" data-img-link="img/logo.webp" alt="Media 4 Masscomm Logo" class="h-14 sm:h-16 w-auto max-w-[240px] object-contain" />
    </a>
    <nav aria-label="Main Navigation" class="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
      <a href="../../../index.html" data-page-link="index.html" data-nav="index.html" data-i18n="nav_home" class="nav-link hover:text-amber-400 transition">Home</a>
      <a href="../../about.html" data-page-link="about.html" data-nav="about.html" data-i18n="nav_about" class="nav-link hover:text-amber-400 transition">About</a>
      <a href="../../service.html" data-page-link="service.html" data-nav="service.html" data-i18n="nav_service" class="nav-link hover:text-amber-400 transition">Service</a>
      <a href="../../work.html" data-page-link="work.html" data-nav="work.html" data-i18n="nav_work" class="nav-link hover:text-amber-400 transition">Our Work</a>
      <a href="../../blog.html" data-page-link="blog.html" data-nav="blog.html" data-i18n="nav_blog" class="nav-link text-amber-400 border-b border-amber-400 pb-0.5 transition">Blog</a>
      <a href="../../team.html" data-page-link="team.html" data-nav="team.html" data-i18n="nav_team" class="nav-link hover:text-amber-400 transition">Team</a>
      <a href="../../contact.html" data-page-link="contact.html" data-nav="contact.html" data-i18n="nav_contact" class="nav-link hover:text-amber-400 transition">Contact Us</a>
      <a href="../../career.html" data-page-link="career.html" data-nav="career.html" data-i18n="nav_career" class="nav-link hover:text-amber-400 transition">Career</a>
    </nav>
    <div class="flex items-center gap-3">
      <a href="../../contact.html" class="px-4 py-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs hover:brightness-110 transition">Get Quote</a>
    </div>
  </div>
</header>`;
  }

  function buildStaticFooterHtml() {
    return `<footer class="bg-black pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t gold-border">
  <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b gold-border">
    <div class="lg:col-span-4 space-y-4">
      <a href="../../../index.html" data-page-link="index.html" class="inline-flex items-center">
        <img src="../../img/logo.webp" data-img-link="img/logo.webp" alt="Media 4 Masscomm Logo" class="h-14 w-auto max-w-[220px] object-contain" />
      </a>
      <div class="font-display font-bold text-base gold-gradient-text">MEDIA 4 MASSCOMM PRIVATE LIMITED</div>
      <p class="text-[11px] uppercase tracking-widest text-amber-400/80">Media 4 Masscomm Pvt. Ltd. • M4M</p>
      <p data-i18n="footer_about" class="text-zinc-400 text-sm leading-relaxed">
        Turnkey experiential marketing, corporate events, 3D exhibition pavilions, architectural site branding, outdoor OOH, and RWA activations across 25+ Indian cities.
      </p>
    </div>
    <div class="lg:col-span-2">
      <h3 data-i18n="footer_quick_menu" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Quick Menu</h3>
      <ul class="space-y-2.5 text-sm text-zinc-400">
        <li><a href="../../../index.html" data-page-link="index.html" data-i18n="nav_home" class="hover:text-amber-300 transition">Home</a></li>
        <li><a href="../../about.html" data-page-link="about.html" data-i18n="nav_about" class="hover:text-amber-300 transition">About</a></li>
        <li><a href="../../service.html" data-page-link="service.html" data-i18n="nav_service" class="hover:text-amber-300 transition">Service</a></li>
        <li><a href="../../work.html" data-page-link="work.html" data-i18n="nav_work" class="hover:text-amber-300 transition">Our Work</a></li>
        <li><a href="../../blog.html" data-page-link="blog.html" data-i18n="nav_blog" class="hover:text-amber-300 transition">Blog</a></li>
        <li><a href="../../team.html" data-page-link="team.html" data-i18n="nav_team" class="hover:text-amber-300 transition">Team</a></li>
        <li><a href="../../contact.html" data-page-link="contact.html" data-i18n="nav_contact" class="hover:text-amber-300 transition">Contact Us</a></li>
        <li><a href="../../career.html" data-page-link="career.html" data-i18n="nav_career" class="hover:text-amber-300 transition">Career</a></li>
        <li><a href="../../privacy-policy.html" data-page-link="privacy-policy.html" data-i18n="nav_privacy" class="hover:text-amber-300 transition">Privacy Policy</a></li>
      </ul>
    </div>
    <div class="lg:col-span-3 space-y-3 text-sm text-zinc-400">
      <h3 data-i18n="footer_get_in_touch" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Get In Touch</h3>
      <div class="text-white font-semibold">Media 4 Masscomm Pvt. Ltd.</div>
      <p class="leading-relaxed">
        <a href="https://maps.app.goo.gl/fnmJSdQf45tYvAuh7" target="_blank" rel="noopener noreferrer" class="hover:text-amber-300 transition">
          101, 1st Floor, Vipul Business Park, Sohna - Gurgaon Rd, Sector 48, Gurugram, Haryana 122018, India ↗
        </a>
      </p>
      <p class="text-xs text-zinc-300">
        Phone: <a href="tel:+919871509943" class="text-amber-300 hover:text-amber-200 transition">+91 98715 09943</a>
      </p>
      <p class="text-xs text-zinc-300">
        Email: <a href="mailto:media4masscomm2023@gmail.com" class="text-amber-300 hover:text-amber-200 transition">media4masscomm2023@gmail.com</a>
      </p>
      <p data-i18n="footer_hours" class="text-xs text-zinc-400">Mon – Sat: 10:00 AM – 7:00 PM IST</p>
      <p class="text-xs text-zinc-500">Gurugram HQ • Delhi NCR • 25+ Cities Across India</p>
    </div>
    <div class="lg:col-span-3 space-y-4">
      <h3 data-i18n="footer_social" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Social Media Links</h3>
      <div class="flex flex-wrap items-center gap-3">
        <a href="https://www.instagram.com/media4masscomm_private_limited" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="px-3 py-2 rounded-full border gold-border text-amber-300 text-xs hover:bg-amber-400 hover:text-black transition">Instagram</a>
        <a href="https://www.linkedin.com/company/media-4-masscomm-private-limited/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="px-3 py-2 rounded-full border gold-border text-amber-300 text-xs hover:bg-amber-400 hover:text-black transition">LinkedIn</a>
        <a href="https://maps.app.goo.gl/fnmJSdQf45tYvAuh7" target="_blank" rel="noopener noreferrer" aria-label="Google Maps" class="px-3 py-2 rounded-full border gold-border text-amber-300 text-xs hover:bg-amber-400 hover:text-black transition">Maps</a>
      </div>
    </div>
  </div>
  <div class="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
    <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-zinc-500 text-xs">
      <p data-i18n="footer_copy">© 2026 Media 4 Masscomm Pvt. Ltd. All Rights Reserved.</p>
      <span aria-hidden="true" class="text-zinc-700">•</span>
      <a href="../../privacy-policy.html" data-page-link="privacy-policy.html" data-i18n="nav_privacy" class="text-zinc-400 hover:text-amber-300 transition">Privacy Policy</a>
    </div>
    <a href="#top" class="text-xs text-zinc-400 hover:text-amber-300">Back to Top ↑</a>
  </div>
</footer>`;
  }

  function generateBlogPostHtml(rawPost, allPosts = []) {
    const post = normalizePost(rawPost);
    const canonical = post.canonicalUrl;
    const ogImgAbs = toAbsoluteAssetUrl(post.ogImage || post.coverImage);
    const coverImgAbs = toAbsoluteAssetUrl(post.coverImage);
    const coverRel = toDepth2RelativeUrl(post.coverImage);

    const kwParts = [post.focusKeyword, post.secondaryKeywords].filter(Boolean);
    const keywordsMeta = kwParts.join(", ");

    const allPublished = (allPosts || []).map(normalizePost).filter(p => p.status === "published");
    const myGlobalIdx = allPublished.findIndex(p => p.slug === post.slug);
    const sameCat = allPublished.filter(p => p.category === post.category);
    const myCatIdx = sameCat.findIndex(p => p.slug === post.slug);

    const relatedCandidates = [];
    if (sameCat.length > 1 && myCatIdx !== -1) {
      relatedCandidates.push(sameCat[(myCatIdx + 1) % sameCat.length]);
      if (sameCat.length > 2) relatedCandidates.push(sameCat[(myCatIdx + 2) % sameCat.length]);
    }
    if (allPublished.length > 1 && myGlobalIdx !== -1) {
      for (let offset = 1; offset < allPublished.length && relatedCandidates.length < 5; offset++) {
        relatedCandidates.push(allPublished[(myGlobalIdx + offset) % allPublished.length]);
      }
    }

    const seenRel = new Set([post.slug]);
    const related = [];
    for (const cand of relatedCandidates) {
      if (cand && !seenRel.has(cand.slug)) {
        seenRel.add(cand.slug);
        related.push(cand);
        if (related.length === 3) break;
      }
    }

    const relatedHtml = related.map(r => `
      <article class="bg-zinc-900/75 border gold-border rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400 transition">
        <div>
          <a href="../${escapeHtml(r.slug)}/" class="block aspect-[16/10] w-full overflow-hidden bg-black border-b gold-border">
            <img src="${escapeHtml(toDepth2RelativeUrl(r.coverImage))}" alt="${escapeHtml(r.coverAlt)}" loading="lazy" decoding="async" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
          </a>
          <div class="p-5">
            <div class="text-[11px] text-amber-300 font-semibold mb-2">${escapeHtml(r.category)} • ${escapeHtml(r.date)}</div>
            <h3 class="font-display text-base font-bold text-white leading-snug mb-2">
              <a href="../${escapeHtml(r.slug)}/" class="hover:text-amber-300 transition">${escapeHtml(r.title)}</a>
            </h3>
            <p class="text-zinc-400 text-xs leading-relaxed line-clamp-2">${escapeHtml(r.excerpt)}</p>
          </div>
        </div>
        <div class="px-5 pb-5">
          <a href="../${escapeHtml(r.slug)}/" class="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4">Read Article →</a>
        </div>
      </article>
    `).join("");

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription,
      image: [coverImgAbs],
      author: {
        "@type": "Person",
        name: post.author
      },
      publisher: {
        "@type": "Organization",
        name: PUBLISHER_NAME,
        logo: {
          "@type": "ImageObject",
          url: PUBLISHER_LOGO
        }
      },
      datePublished: post.date,
      dateModified: post.updatedDate,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonical
      }
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_BASE_URL}/asset/blog.html` },
        { "@type": "ListItem", position: 3, name: post.title, item: canonical }
      ]
    };

    const faqs = extractFaqItems(post.content);
    const faqSchemaTag = faqs.length ? `\n  <script type="application/ld+json">\n  ${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(f => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer }
      }))
    }, null, 2).replace(/\n/g, "\n  ")}\n  </script>` : "";

    const bodyHtml = renderMarkdown(post.content, { imagePrefix: "../../" });

    return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(post.seoTitle)}</title>
  <meta name="description" content="${escapeHtml(post.seoDescription)}" />
${keywordsMeta ? `  <meta name="keywords" content="${escapeHtml(keywordsMeta)}" />\n` : ""}  <meta name="author" content="${escapeHtml(post.author)}" />
  <meta name="robots" content="${escapeHtml(post.robots)}" />
  <meta name="google-site-verification" content="nl_4Syhs9EOvLR3NcLqI89DqYu067PMgMyLLhUyTewo" />
  <meta name="theme-color" content="#CFB27A" />
  <meta name="geo.region" content="IN-HR" />
  <meta name="geo.placename" content="Sector 48, Sohna Road, Gurugram, Haryana, India" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />

  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="${PUBLISHER_NAME}" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${escapeHtml(post.ogTitle)}" />
  <meta property="og:description" content="${escapeHtml(post.ogDescription)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:image" content="${escapeHtml(ogImgAbs)}" />
  <meta property="article:published_time" content="${escapeHtml(post.date)}" />
  <meta property="article:modified_time" content="${escapeHtml(post.updatedDate)}" />
  <meta property="article:section" content="${escapeHtml(post.category)}" />
  <meta property="article:author" content="${escapeHtml(post.author)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(post.ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(post.ogDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImgAbs)}" />

  <script type="application/ld+json">
  ${JSON.stringify(articleSchema, null, 2).replace(/\n/g, "\n  ")}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema, null, 2).replace(/\n/g, "\n  ")}
  </script>${faqSchemaTag}

  <link rel="icon" type="image/png" sizes="32x32" href="../../img/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="202x202" href="../../img/favicon.png" />
  <link rel="shortcut icon" type="image/x-icon" href="../../img/favicon.ico" />
  <link rel="apple-touch-icon" href="../../img/favicon.png" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            amber: {
              200: '#f0dfc0',
              300: '#e2cca0',
              400: '#cfb27a',
              500: '#bfa065',
              600: '#9e814b'
            }
          }
        }
      }
    };
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../css/style.css" />
</head>

<body id="top" class="bg-black text-zinc-100 antialiased selection:bg-amber-400 selection:text-black">

  <div id="siteHeader">
    ${buildStaticHeaderHtml()}
  </div>

  <main class="pt-20">
    <!-- Article Hero & Breadcrumbs -->
    <section class="relative py-16 px-4 border-b gold-border overflow-hidden">
      <img src="../../img/background.webp" alt="" aria-hidden="true" fetchpriority="high" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none" />
      <div class="absolute inset-0 bg-black/80 pointer-events-none"></div>
      <div class="absolute inset-0 hero-spotlight pointer-events-none"></div>

      <div class="relative z-10 max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-5">
          <a href="../../../index.html" class="hover:text-amber-300 transition">Home</a>
          <span>/</span>
          <a href="../../blog.html" class="hover:text-amber-300 transition">Blog</a>
          <span>/</span>
          <span class="text-amber-300 truncate max-w-xs sm:max-w-md">${escapeHtml(post.title)}</span>
        </nav>

        <div class="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span class="px-3.5 py-1 rounded-full bg-amber-400/15 border gold-border text-amber-300 font-semibold">${escapeHtml(post.category)}</span>
          <span class="text-zinc-300">Published: <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time></span>
          <span class="text-zinc-400">• Updated: <time datetime="${escapeHtml(post.updatedDate)}">${escapeHtml(post.updatedDate)}</time></span>
          <span class="text-zinc-400">• ${escapeHtml(post.readTime)}</span>
        </div>

        <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight gold-gradient-text mb-5">
          ${escapeHtml(post.title)}
        </h1>

        <p class="text-zinc-300 text-base sm:text-lg leading-relaxed mb-6">
          ${escapeHtml(post.excerpt)}
        </p>

        <div class="flex items-center gap-3 text-xs text-zinc-400">
          <span>Written by <strong class="text-white">${escapeHtml(post.author)}</strong></span>
          <span>•</span>
          <span>Media 4 Masscomm Editorial Studio, Sector 48 Gurugram</span>
        </div>
      </div>
    </section>

    <!-- Full Crawl-Ready Article Body -->
    <section class="py-14 border-b gold-border">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <figure class="mb-10 rounded-2xl overflow-hidden border gold-border gold-glow bg-zinc-900">
          <img src="${escapeHtml(coverRel)}" alt="${escapeHtml(post.coverAlt)}" class="w-full max-h-[480px] object-cover" />
        </figure>

        <article class="max-w-none">
          ${bodyHtml}
        </article>

        <!-- Internal Service CTA -->
        <aside class="mt-12 p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border gold-border gold-glow flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p class="text-xs uppercase tracking-widest text-amber-400 mb-1">Turnkey Execution • Gurugram & Pan-India</p>
            <h2 class="font-display text-xl sm:text-2xl font-bold text-white">Planning an Event, Exhibition, or Site Branding Mandate?</h2>
            <p class="text-zinc-400 text-xs sm:text-sm mt-1">Explore our <a href="../../service.html" class="text-amber-300 underline">turnkey services</a> and <a href="../../work.html" class="text-amber-300 underline">650+ completed projects</a>.</p>
          </div>
          <a href="../../contact.html" class="px-6 py-3 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs sm:text-sm shrink-0 text-center hover:brightness-110 transition">
            Request Proposal →
          </a>
        </aside>
      </div>
    </section>

    ${related.length ? `<!-- Related Articles -->
    <section class="py-16 bg-zinc-950/70 border-b gold-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between gap-4 mb-8">
          <h2 class="font-display text-2xl sm:text-3xl font-bold gold-gradient-text">Related Articles</h2>
          <a href="../../blog.html" class="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4">All Blog Posts →</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${relatedHtml}
        </div>
      </div>
    </section>` : ""}
  </main>

  <div id="siteFooter">
    ${buildStaticFooterHtml()}
  </div>

  <script src="../../js/script.js" defer></script>
</body>

</html>
`;
  }

  function generateRedirectHtml(fromSlug, toSlug) {
    const targetUrl = getBlogUrl(toSlug);
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="robots" content="noindex, follow" />
  <meta http-equiv="refresh" content="0; url=${escapeHtml(targetUrl)}" />
  <link rel="canonical" href="${escapeHtml(targetUrl)}" />
  <title>Redirecting to Updated Article | Media 4 Masscomm</title>
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</head>
<body style="background:#000;color:#cfb27a;font-family:sans-serif;padding:2rem;text-align:center;">
  <p>This article has moved permanently from <code>${escapeHtml(fromSlug)}</code> to <a href="${escapeHtml(targetUrl)}" style="color:#f0dfc0;">${escapeHtml(targetUrl)}</a>.</p>
</body>
</html>
`;
  }

  function generateBlogDataJs(posts) {
    const normalized = (posts || []).map(normalizePost);
    return `// Media 4 Masscomm Pvt. Ltd. — Published & Draft Blog Posts Dataset\n// Managed via asset/workbench.html\n\nwindow.M4M_DEFAULT_BLOGS = ${JSON.stringify(normalized, null, 2)};\n`;
  }

  function generateSitemapXml(posts, staticLastmodMap = {}) {
    const published = (posts || [])
      .map(normalizePost)
      .filter(p => p.status === "published" && !/noindex/i.test(p.robots));

    const staticUrls = [
      { loc: `${SITE_BASE_URL}/`, fileKey: "index.html", changefreq: "weekly", priority: "1.0" },
      { loc: `${SITE_BASE_URL}/asset/about.html`, fileKey: "asset/about.html", changefreq: "monthly", priority: "0.8" },
      { loc: `${SITE_BASE_URL}/asset/service.html`, fileKey: "asset/service.html", changefreq: "monthly", priority: "0.9" },
      { loc: `${SITE_BASE_URL}/asset/work.html`, fileKey: "asset/work.html", changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_BASE_URL}/asset/blog.html`, fileKey: "asset/blog.html", changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_BASE_URL}/asset/team.html`, fileKey: "asset/team.html", changefreq: "monthly", priority: "0.7" },
      { loc: `${SITE_BASE_URL}/asset/contact.html`, fileKey: "asset/contact.html", changefreq: "monthly", priority: "0.8" },
      { loc: `${SITE_BASE_URL}/asset/career.html`, fileKey: "asset/career.html", changefreq: "monthly", priority: "0.7" },
      { loc: `${SITE_BASE_URL}/asset/privacy-policy.html`, fileKey: "asset/privacy-policy.html", changefreq: "monthly", priority: "0.6" }
    ].map(u => ({
      loc: u.loc,
      lastmod: staticLastmodMap[u.fileKey] || "",
      changefreq: u.changefreq,
      priority: u.priority
    }));

    const blogUrls = published.map(p => ({
      loc: getBlogUrl(p.slug),
      lastmod: p.updatedDate || p.date,
      changefreq: "monthly",
      priority: "0.8"
    }));

    const entries = [...staticUrls, ...blogUrls].map(u => {
      const lastmodLine = u.lastmod ? `\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(u.loc)}</loc>${lastmodLine}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
    }).join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  }

  function generateRobotsTxt() {
    return `User-agent: *\nAllow: /\nDisallow: /asset/workbench.html\nDisallow: /asset/crm.html\n\nSitemap: ${SITE_BASE_URL}/sitemap.xml\n`;
  }

  // Pure-JS CRC32 + Uncompressed ZIP Archive Builder (zero external dependencies)
  const crcTable = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZipBytes(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach(file => {
      const nameBytes = enc.encode(file.path.replace(/^\/+/, ""));
      const dataBytes = file.content instanceof Uint8Array ? file.content : enc.encode(String(file.content));
      const crc = crc32(dataBytes);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true);      // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    });

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLength = offset + centralSize + eocd.length;
    const out = new Uint8Array(totalLength);
    let pos = 0;
    for (const p of localParts) { out.set(p, pos); pos += p.length; }
    for (const p of centralParts) { out.set(p, pos); pos += p.length; }
    out.set(eocd, pos);
    return out;
  }

  function buildPublishPackageFiles(posts, redirects = [], staticLastmodMap = {}) {
    const normalized = (posts || []).map(normalizePost);
    const files = [];

    normalized
      .filter(p => p.status === "published")
      .forEach(post => {
        files.push({
          path: `asset/blog/${post.slug}/index.html`,
          content: generateBlogPostHtml(post, normalized)
        });
      });

    (redirects || []).forEach(r => {
      const fromSlug = slugify(r.fromSlug);
      const toSlug = slugify(r.toSlug);
      if (!fromSlug || !toSlug || fromSlug === toSlug) return;
      const stillPublishedAsOld = normalized.some(p => p.status === "published" && p.slug === fromSlug);
      if (!stillPublishedAsOld) {
        files.push({
          path: `asset/blog/${fromSlug}/index.html`,
          content: generateRedirectHtml(fromSlug, toSlug)
        });
      }
    });

    files.push({ path: "asset/js/blog-data.js", content: generateBlogDataJs(normalized) });
    files.push({ path: "sitemap.xml", content: generateSitemapXml(normalized, staticLastmodMap) });
    files.push({ path: "robots.txt", content: generateRobotsTxt() });

    return files;
  }

  root.M4MBlogEngine = {
    SITE_BASE_URL,
    slugify,
    getBlogUrl,
    normalizePost,
    renderMarkdown,
    renderBlogCardHtml,
    extractFaqItems,
    generateBlogPostHtml,
    generateRedirectHtml,
    generateBlogDataJs,
    generateSitemapXml,
    generateRobotsTxt,
    buildPublishPackageFiles,
    buildZipBytes
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.M4MBlogEngine;
  }
})(typeof window !== "undefined" ? window : globalThis);
