#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT_DIR = process.cwd();
const BLOG_DIR = path.join(ROOT_DIR, "asset", "blog");
const BLOG_DATA_PATH = path.join(ROOT_DIR, "asset", "js", "blog-data.js");

const engine = require(path.join(ROOT_DIR, "asset", "js", "blog-engine.js"));

function loadLocalBlogData() {
  globalThis.window = globalThis.window || {};
  delete require.cache[require.resolve(BLOG_DATA_PATH)];
  require(BLOG_DATA_PATH);
  const rawPosts = Array.isArray(globalThis.window.M4M_DEFAULT_BLOGS)
    ? globalThis.window.M4M_DEFAULT_BLOGS
    : [];

  const redirectsPath = path.join(ROOT_DIR, "asset", "js", "blog-redirects.json");
  let redirects = [];
  if (fs.existsSync(redirectsPath)) {
    redirects = JSON.parse(fs.readFileSync(redirectsPath, "utf8"));
  }
  return { posts: rawPosts, redirects, source: "local (asset/js/blog-data.js)" };
}

async function loadFromSupabase(url, key) {
  const base = url.replace(/\/+$/, "");
  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    Accept: "application/json"
  };

  const postsRes = await fetch(`${base}/rest/v1/blog_posts?select=*&order=date.desc`, { headers });
  if (!postsRes.ok) {
    throw new Error(`Supabase blog_posts fetch failed (${postsRes.status} ${postsRes.statusText})`);
  }
  const rows = await postsRes.json();

  let redirects = [];
  const redirRes = await fetch(`${base}/rest/v1/blog_redirects?select=from_slug,to_slug`, { headers });
  if (redirRes.ok) {
    const rRows = await redirRes.json();
    redirects = (rRows || []).map(r => ({ fromSlug: r.from_slug, toSlug: r.to_slug }));
  }

  const posts = (rows || []).map(row => ({
    id: row.id,
    slug: row.slug,
    status: row.status,
    title: row.title,
    category: row.category,
    author: row.author,
    date: row.date,
    updatedDate: row.updated_date || row.updatedDate || row.date,
    readTime: row.read_time || row.readTime,
    coverImage: row.cover_image || row.coverImage,
    coverAlt: row.cover_alt || row.coverAlt,
    excerpt: row.excerpt,
    content: row.content,
    seoTitle: row.seo_title || row.seoTitle,
    seoDescription: row.seo_description || row.seoDescription,
    focusKeyword: row.focus_keyword || row.focusKeyword,
    secondaryKeywords: row.secondary_keywords || row.secondaryKeywords,
    canonicalUrl: row.canonical_url || row.canonicalUrl,
    ogTitle: row.og_title || row.ogTitle,
    ogDescription: row.og_description || row.ogDescription,
    ogImage: row.og_image || row.ogImage,
    robots: row.robots
  }));

  return { posts, redirects, source: "Supabase Postgres" };
}

function validateSlugsAndMetadata(rawPosts) {
  const seenSlugs = new Map();
  const normalized = [];

  for (let i = 0; i < rawPosts.length; i++) {
    const raw = rawPosts[i];
    if (!raw || !String(raw.title || "").trim()) {
      throw new Error(`Blog post at index ${i} is missing a title.`);
    }
    const post = engine.normalizePost(raw);
    if (!post.slug) {
      throw new Error(`Blog post "${post.title}" produced an empty URL slug.`);
    }
    if (seenSlugs.has(post.slug)) {
      throw new Error(
        `Duplicate blog slug detected: "${post.slug}" (used by "${seenSlugs.get(post.slug)}" and "${post.title}").`
      );
    }
    seenSlugs.set(post.slug, post.title);

    if (post.status === "published") {
      if (!post.seoTitle) throw new Error(`Published post "${post.slug}" missing seoTitle.`);
      if (!post.seoDescription) throw new Error(`Published post "${post.slug}" missing seoDescription.`);
      if (!post.canonicalUrl || !/^https?:\/\//i.test(post.canonicalUrl)) {
        throw new Error(`Published post "${post.slug}" must have an absolute canonicalUrl.`);
      }
      if (!post.content) throw new Error(`Published post "${post.slug}" has empty content.`);
    }
    normalized.push(post);
  }
  return normalized;
}

function removeStaleBlogDirs(keepSlugs) {
  if (!fs.existsSync(BLOG_DIR)) return 0;
  let removed = 0;
  for (const entry of fs.readdirSync(BLOG_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (!keepSlugs.has(entry.name)) {
      fs.rmSync(path.join(BLOG_DIR, entry.name), { recursive: true, force: true });
      removed++;
    }
  }
  return removed;
}

function collectCoreLastmods() {
  const files = [
    "index.html",
    "asset/about.html",
    "asset/service.html",
    "asset/work.html",
    "asset/blog.html",
    "asset/team.html",
    "asset/contact.html",
    "asset/career.html",
    "asset/privacy-policy.html"
  ];
  const map = {};
  for (const rel of files) {
    const abs = path.join(ROOT_DIR, rel);
    if (fs.existsSync(abs)) {
      map[rel] = fs.statSync(abs).mtime.toISOString().slice(0, 10);
    }
  }
  return map;
}

function injectPreRenderedBlogCards(fileRel, startMarker, endMarker, cardsHtml) {
  const abs = path.join(ROOT_DIR, fileRel);
  if (!fs.existsSync(abs)) return false;
  const html = fs.readFileSync(abs, "utf8");
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);
  if (sIdx === -1 || eIdx === -1 || eIdx < sIdx) return false;
  const updated = `${html.slice(0, sIdx + startMarker.length)}\n${cardsHtml}\n        ${html.slice(eIdx)}`;
  if (updated !== html) {
    fs.writeFileSync(abs, updated, "utf8");
  }
  return true;
}

function syncBotKnowledgeBlogIndex(publicPosts) {
  const kbPath = path.join(ROOT_DIR, "asset", "js", "bot-knowledge.json");
  if (!fs.existsSync(kbPath)) return false;
  const kb = JSON.parse(fs.readFileSync(kbPath, "utf8"));
  kb.updatedAt = new Date().toISOString().slice(0, 10);
  kb.blogIndex = publicPosts.map(p => ({
    title: p.title,
    slug: p.slug,
    url: `blog/${p.slug}/`,
    category: p.category || "Event Planning",
    focusKeyword: p.focusKeyword || "",
    excerpt: p.excerpt || ""
  }));
  fs.writeFileSync(kbPath, `${JSON.stringify(kb, null, 2)}\n`, "utf8");
  return kb.blogIndex.length;
}

async function main() {
  const supabaseUrl = (process.env.SUPABASE_URL || "").trim();
  const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || "").trim();

  if (Boolean(supabaseUrl) !== Boolean(supabaseKey)) {
    console.warn("[build-blogs] WARNING: Only one of SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is set; falling back to local asset/js/blog-data.js.");
  }

  const data = supabaseUrl && supabaseKey
    ? await loadFromSupabase(supabaseUrl, supabaseKey)
    : loadLocalBlogData();

  console.log(`[build-blogs] Loaded ${data.posts.length} post(s) from ${data.source}`);

  const allNormalized = validateSlugsAndMetadata(data.posts);
  // Keep only published posts inside public frontend asset/js/blog-data.js so drafts never leak to public JS
  const publicPosts = allNormalized
    .filter(p => p.status === "published")
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  // Pre-render crawlable blog cards into index.html (latest 3) & asset/blog.html (all published)
  if (typeof engine.renderBlogCardHtml === "function") {
    const homeCards = publicPosts
      .slice(0, 3)
      .map(p => engine.renderBlogCardHtml(p, { assetPrefix: "asset/", blogBase: "asset/blog/" }))
      .join("");
    injectPreRenderedBlogCards("index.html", "<!-- M4M_RECENT_BLOGS_START -->", "<!-- M4M_RECENT_BLOGS_END -->", homeCards);

    const blogIndexCards = publicPosts
      .map(p => engine.renderBlogCardHtml(p, { assetPrefix: "", blogBase: "blog/" }))
      .join("");
    injectPreRenderedBlogCards("asset/blog.html", "<!-- M4M_BLOG_POSTS_START -->", "<!-- M4M_BLOG_POSTS_END -->", blogIndexCards);
  }

  const staticLastmodMap = collectCoreLastmods();
  const files = engine.buildPublishPackageFiles(publicPosts, data.redirects, staticLastmodMap);
  const activeBlogSlugs = new Set();

  for (const f of files) {
    const abs = path.join(ROOT_DIR, f.path);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, f.content, "utf8");
    const m = f.path.match(/^asset\/blog\/([^/]+)\/index\.html$/);
    if (m) activeBlogSlugs.add(m[1]);
  }

  const pruned = removeStaleBlogDirs(activeBlogSlugs);
  const indexedCount = syncBotKnowledgeBlogIndex(publicPosts);
  console.log(
    `[build-blogs] Generated ${activeBlogSlugs.size} static HTML blog/redirect page(s), updated blog-data.js (${publicPosts.length} published), bot-knowledge.json (${indexedCount} blogs), sitemap.xml, robots.txt. Pruned ${pruned} stale folder(s).`
  );
}

main().catch(err => {
  console.error("[build-blogs] BUILD FAILED:", err.message);
  process.exit(1);
});

