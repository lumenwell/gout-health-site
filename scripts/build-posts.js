const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = process.cwd();
const postDir = path.join(root, "post");
const files = fs.readdirSync(postDir).filter((f) => f.endsWith(".html"));

function getMeta(html, name) {
  const re = new RegExp(`<meta\\s+name=["']${name}["']\\s+content=["']([^"']*)["']`, "i");
  const m = html.match(re);
  return m ? m[1].trim() : "";
}

function decodeHtml(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

const posts = files.map((file) => {
  const fullPath = path.join(postDir, file);
  const html = fs.readFileSync(fullPath, "utf8");
  const slug = file.replace(/\.html$/i, "");

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = decodeHtml(titleMatch ? titleMatch[1] : slug).trim();
  const category = decodeHtml(getMeta(html, "category") || "Natural Remedies");
  const mins = Number(getMeta(html, "read-time")) || 5;
  const excerpt = decodeHtml(getMeta(html, "description") || "");
  const dateMeta = getMeta(html, "date");

  let ts = Date.parse(dateMeta);
  if (!Number.isFinite(ts)) {
    try {
      const gitTs = execSync(`git log -1 --format=%ct -- "post/${file}"`, {
        cwd: root,
        encoding: "utf8"
      }).trim();
      ts = Number(gitTs) * 1000;
    } catch (_) {
      ts = fs.statSync(fullPath).mtimeMs;
    }
  }

  const coverRel = `images/${slug}/1.png`;
  const cover = fs.existsSync(path.join(root, coverRel)) ? coverRel : "images/1.jpg";

  return {
    ts: Number.isFinite(ts) ? ts : 0,
    file,
    row: [category, mins, title, excerpt, `post/${file}`, cover]
  };
});

posts.sort((a, b) => (b.ts - a.ts) || a.file.localeCompare(b.file));
const payload = JSON.stringify(posts.map((p) => p.row));

const indexPath = path.join(root, "index.html");
let indexHtml = fs.readFileSync(indexPath, "utf8");
const markerRe = /<!-- POSTS_DATA_START -->[\s\S]*?<!-- POSTS_DATA_END -->/;
const replacement = `<!-- POSTS_DATA_START -->\n<script>window.__STILLWELL_POSTS__ = ${payload};</script>\n<!-- POSTS_DATA_END -->`;

if (!markerRe.test(indexHtml)) {
  throw new Error("Missing POSTS_DATA_START / POSTS_DATA_END markers in index.html");
}

indexHtml = indexHtml.replace(markerRe, replacement);
fs.writeFileSync(indexPath, indexHtml, "utf8");
console.log(`Updated ${posts.length} posts in index.html (latest: ${posts[0] && posts[0].file})`);
const siteOrigin = "https://lumenwell.github.io/gout-health-site";

function toIsoDate(ts, file) {
  const html = fs.readFileSync(path.join(root, "post", file), "utf8");
  const m = html.match(/<meta\s+name=["']date["']\s+content=["']([^"']+)["']/i);
  if (m && /^\d{4}-\d{2}-\d{2}$/.test(m[1].trim())) return m[1].trim();
  return new Date(ts || Date.now()).toISOString().slice(0, 10);
}

const sitemapUrls = [
  `  <url><loc>${siteOrigin}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>`,
  ...posts.map((p) => {
    const loc = `${siteOrigin}/${p.row[4].replace(/^\/+/, "")}`;
    const lastmod = toIsoDate(p.ts, p.file);
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`;
  })
].join("\n");

const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${sitemapUrls}\n` +
  `</urlset>\n`;

fs.writeFileSync(path.join(root, "sitemap.xml"), sitemapXml, "utf8");
