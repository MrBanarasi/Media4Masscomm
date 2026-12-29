#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT_DIR = process.cwd();
const engine = require(path.join(ROOT_DIR, "asset", "js", "blog-engine.js"));

const failures = [];
const fail = (msg) => failures.push(msg);

function listFilesRecursive(dir, extFilter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(full, extFilter));
    } else if (!extFilter || extFilter.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function checkLocalLinks(htmlPath, htmlContent) {
  const dir = path.dirname(htmlPath);
  const relName = path.relative(ROOT_DIR, htmlPath);
  const matches = htmlContent.matchAll(/(?:href|src)="([^"]+)"/g);
  for (const m of matches) {
    const rawRef = m[1];
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(rawRef)) continue;
    const cleanRef = rawRef.split("#")[0].split("?")[0];
    if (!cleanRef) continue;
    const decoded = decodeURIComponent(cleanRef);
    const target = path.resolve(dir, decoded);
    if (!fs.existsSync(target)) {
      fail(`Broken local reference in ${relName}: "${rawRef}"`);
    }
  }
}

function validateCoreHtmlPages() {
  const coreFiles = [
    path.join(ROOT_DIR, "index.html"),
    ...["about.html", "service.html", "work.html", "blog.html", "team.html", "contact.html", "career.html", "privacy-policy.html"].map(
      f => path.join(ROOT_DIR, "asset", f)
    )
  ];

  for (const file of coreFiles) {
    if (!fs.existsSync(file)) {
      fail(`Missing core HTML page: ${path.relative(ROOT_DIR, file)}`);
      continue;
    }
    const html = fs.readFileSync(file, "utf8");
    const rel = path.relative(ROOT_DIR, file);
    if (!/<title>[^<]+<\/title>/i.test(html)) fail(`${rel}: missing <title>`);
    if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) fail(`${rel}: missing meta description`);
    if (!/<link\s+rel="canonical"\s+href="https?:\/\/[^"]+"/i.test(html)) fail(`${rel}: missing absolute canonical`);

    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        fail(`${rel}: invalid JSON-LD (${err.message})`);
      }
    }

    if (rel === "index.html" && !html.includes("<article")) {
      fail("index.html: #recentBlogsGrid must pre-render crawlable <article> cards at build time");
    }
    if (rel === "asset\\blog.html" || rel === "asset/blog.html") {
      if (!html.includes("<article")) {
        fail("asset/blog.html: #blogPostsGrid must pre-render crawlable <article> cards at build time");
      }
    }
    if (/href=["'][^"']*(?:workbench|crm)\.html/i.test(html)) {
      fail(`${rel}: public pages must NOT link to workbench.html or crm.html`);
    }

    checkLocalLinks(file, html);
  }
  return coreFiles.length;
}

function validateBlogPagesAndData() {
  globalThis.window = {};
  const blogDataPath = path.join(ROOT_DIR, "asset", "js", "blog-data.js");
  require(blogDataPath);
  const posts = (globalThis.window.M4M_DEFAULT_BLOGS || []).map(engine.normalizePost);

  const seenCanonicals = new Set();
  const seenTitles = new Set();

  for (const post of posts) {
    if (post.status === "draft") {
      fail(`Draft post "${post.slug}" leaked into public asset/js/blog-data.js`);
      continue;
    }

    const htmlPath = path.join(ROOT_DIR, "asset", "blog", post.slug, "index.html");
    if (!fs.existsSync(htmlPath)) {
      fail(`Missing generated static HTML page for published blog "${post.slug}"`);
      continue;
    }

    const html = fs.readFileSync(htmlPath, "utf8");
    const rel = path.relative(ROOT_DIR, htmlPath);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch) {
      fail(`${rel}: missing <title>`);
    } else if (seenTitles.has(titleMatch[1])) {
      fail(`${rel}: duplicate <title> "${titleMatch[1]}"`);
    } else {
      seenTitles.add(titleMatch[1]);
    }

    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonMatch || !/^https?:\/\//i.test(canonMatch[1])) {
      fail(`${rel}: missing absolute canonical URL`);
    } else if (seenCanonicals.has(canonMatch[1])) {
      fail(`${rel}: duplicate canonical URL "${canonMatch[1]}"`);
    } else {
      seenCanonicals.add(canonMatch[1]);
    }

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) fail(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);

    if (!html.includes("<article")) fail(`${rel}: missing semantic <article>`);

    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const types = [];
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        types.push(parsed["@type"]);
        if (parsed["@type"] === "BlogPosting") {
          if (!parsed.headline || !parsed.datePublished || !parsed.mainEntityOfPage) {
            fail(`${rel}: incomplete BlogPosting schema`);
          }
          if (!parsed.publisher || parsed.publisher.name !== "Media 4 Masscomm Pvt. Ltd.") {
            fail(`${rel}: BlogPosting publisher must be Media 4 Masscomm Pvt. Ltd.`);
          }
        }
      } catch (err) {
        fail(`${rel}: invalid JSON-LD (${err.message})`);
      }
    }
    if (!types.includes("BlogPosting")) fail(`${rel}: missing BlogPosting JSON-LD`);
    if (!types.includes("BreadcrumbList")) fail(`${rel}: missing BreadcrumbList JSON-LD`);

    checkLocalLinks(htmlPath, html);
  }
  return posts.length;
}

function validateSitemapAndRobots() {
  const kbPath = path.join(ROOT_DIR, "asset", "js", "bot-knowledge.json");
  if (!fs.existsSync(kbPath)) {
    fail("Missing asset/js/bot-knowledge.json");
  } else {
    try {
      const kb = JSON.parse(fs.readFileSync(kbPath, "utf8"));
      const opsNames = (kb.team || []).map(m => m.name);
      ["Shikha Sharma", "Abhishek Singh Rawat", "Harsh Singh"].forEach(reqName => {
        if (!opsNames.includes(reqName)) fail(`bot-knowledge.json missing Operations member: ${reqName}`);
      });
      if (!Array.isArray(kb.blogIndex) || !kb.blogIndex.length) {
        fail("bot-knowledge.json blogIndex must be populated with published blog entries");
      }
    } catch (err) {
      fail(`Invalid JSON in asset/js/bot-knowledge.json: ${err.message}`);
    }
  }

  const smPath = path.join(ROOT_DIR, "sitemap.xml");
  if (!fs.existsSync(smPath)) {
    fail("Missing sitemap.xml");
    return 0;
  }
  const sm = fs.readFileSync(smPath, "utf8");
  if (!sm.includes("<urlset") || !sm.includes("</urlset>")) fail("Invalid sitemap.xml structure");
  if (sm.includes("workbench.html")) fail("sitemap.xml must NOT contain workbench.html");
  if (sm.includes("crm.html")) fail("sitemap.xml must NOT contain crm.html");

  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const posts = (globalThis.window.M4M_DEFAULT_BLOGS || []).map(engine.normalizePost);
  for (const p of posts) {
    const expectedUrl = engine.getBlogUrl(p.slug);
    const shouldBeIndexed = p.status === "published" && !/noindex/i.test(p.robots);
    const present = locs.includes(expectedUrl);
    if (shouldBeIndexed && !present) fail(`sitemap.xml missing published URL: ${expectedUrl}`);
    if (!shouldBeIndexed && present) fail(`sitemap.xml must NOT contain draft/noindex URL: ${expectedUrl}`);
  }

  const robotsPath = path.join(ROOT_DIR, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    fail("Missing robots.txt");
  } else {
    const robots = fs.readFileSync(robotsPath, "utf8");
    if (!robots.includes("Sitemap: https://mrbanarasi.github.io/Media4Masscomm/sitemap.xml")) {
      fail("robots.txt missing canonical Sitemap directive");
    }
  }
  return locs.length;
}

function scanFrontendForLeakedSecrets() {
  const frontendFiles = [
    path.join(ROOT_DIR, "index.html"),
    ...listFilesRecursive(path.join(ROOT_DIR, "asset"), /\.(html|js)$/i)
  ];
  const secretPatterns = [
    /SUPABASE_SERVICE_ROLE_KEY\s*[:=]\s*["'][^"']+["']/i,
    /\bsb_secret_[A-Za-z0-9_-]{10,}/,
    /\bghp_[A-Za-z0-9]{20,}/,
    /\bgithub_pat_[A-Za-z0-9_]{20,}/,
    /\bgho_[A-Za-z0-9]{20,}/,
    /\bghs_[A-Za-z0-9]{20,}/,
    /\bm4m_gh_pat\b/
  ];

  const jwtRegex = /\beyJ[A-Za-z0-9_-]{10,}\.([A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}\b/g;

  for (const f of frontendFiles) {
    const content = fs.readFileSync(f, "utf8");
    const rel = path.relative(ROOT_DIR, f);
    for (const pat of secretPatterns) {
      if (pat.test(content)) {
        fail(`Potential secret or forbidden token pattern (${pat}) found in ${rel}`);
      }
    }
    for (const match of content.matchAll(jwtRegex)) {
      try {
        const b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(Buffer.from(b64, "base64").toString("utf8"));
        if (payload && payload.role === "service_role") {
          fail(`Hardcoded Supabase service_role JWT found in ${rel}`);
        }
      } catch {
        // Ignore malformed non-JSON base64 tokens
      }
    }
  }
}

const coreCount = validateCoreHtmlPages();
const blogCount = validateBlogPagesAndData();
const sitemapCount = validateSitemapAndRobots();
scanFrontendForLeakedSecrets();

if (failures.length) {
  console.error(`[validate-build] FAILED with ${failures.length} error(s):`);
  failures.forEach(msg => console.error(` - ${msg}`));
  process.exit(1);
}

console.log(
  `[validate-build] PASSED: ${coreCount} core pages, ${blogCount} static blog pages, ${sitemapCount} sitemap URLs, 0 broken links, 0 leaked secrets.`
);
