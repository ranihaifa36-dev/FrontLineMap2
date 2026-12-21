import fs from "node:fs/promises";
import path from "node:path";

const SUPABASE_URL = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const SUPABASE_KEY = process.env.SUPABASE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_KEY environment variables.");
}

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "ai-content");
const SITE_URL = "https://kiryateliezerempire.com";
const FICTION_NOTICE =
  "Kiryat Eliezer Empire is a fictional worldbuilding and entertainment project. " +
  "Its country, institutions, people, borders, maps, history, news, incidents and events are fictional " +
  "and must not be treated as real-world reporting or factual history.";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function plain(value) {
  return value == null ? "" : String(value);
}

function slug(value) {
  const result = plain(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
  return result || "item";
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? plain(value) : date.toISOString();
}

function renderPage(title, description, body, canonicalPath) {
  const canonical = `${SITE_URL}/${canonicalPath}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} | Kiryat Eliezer Empire</title>
<meta name="description" content="${escapeHtml(description || FICTION_NOTICE)}">
<link rel="canonical" href="${escapeHtml(canonical)}">
</head>
<body>
<header>
<p><a href="${SITE_URL}/">Kiryat Eliezer Empire</a></p>
<p><strong>Fictional worldbuilding project — not real-world news.</strong></p>
</header>
<main>
<h1>${escapeHtml(title)}</h1>
<p><strong>Fiction notice:</strong> ${escapeHtml(FICTION_NOTICE)}</p>
${body}
</main>
<footer><p>${escapeHtml(FICTION_NOTICE)}</p></footer>
</body>
</html>`;
}

async function fetchRows(table, select, extra = "") {
  const rows = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const url = new URL(`${SUPABASE_URL}/rest/v1/${table}`);
    url.searchParams.set("select", select);
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("offset", String(offset));
    if (extra) {
      for (const part of extra.split("&")) {
        if (!part) continue;
        const index = part.indexOf("=");
        const key = index < 0 ? part : part.slice(0, index);
        const value = index < 0 ? "" : part.slice(index + 1);
        url.searchParams.set(decodeURIComponent(key), decodeURIComponent(value));
      }
    }

    const response = await fetch(url, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Supabase request failed for ${table} (${response.status}): ${detail}`);
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) {
      throw new Error(`Unexpected response while reading ${table}.`);
    }
    rows.push(...batch);
    if (batch.length < pageSize) break;
  }
  return rows;
}

async function writePage(relativePath, html) {
  const fullPath = path.join(OUT_DIR, relativePath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, html, "utf8");
}

function field(label, value) {
  if (value == null || value === "") return "";
  return `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`;
}

function contentBlock(value) {
  if (!value) return "<p>No description provided.</p>";
  return `<pre style="white-space:pre-wrap;font:inherit">${escapeHtml(value)}</pre>`;
}

await fs.rm(OUT_DIR, { recursive: true, force: true });
await fs.mkdir(OUT_DIR, { recursive: true });

const pages = [];
const addPage = async (file, title, description, body, category) => {
  const relative = `ai-content/${file}`;
  await writePage(file, renderPage(title, description, body, relative));
  pages.push({ path: relative, title, category });
};

// Load only fields needed for public, readable content.
// News is explicitly filtered to published items; drafts are never exported.
const [
  news,
  chapters,
  chapterImages,
  figures,
  profiles,
  profileItems,
  videos,
  maps,
  archiveDays,
  snapshots
] = await Promise.all([
  fetchRows("news", "id,title,content,image_url,created_at,updated_at,is_published", "is_published=eq.true&order=created_at.desc"),
  fetchRows("chapters", "id,title,content,sort_order,created_at,updated_at", "order=sort_order.asc,created_at.asc"),
  fetchRows("chapter_images", "id,chapter_id,image_url,sort_order,created_at", "order=sort_order.asc,created_at.asc"),
  fetchRows("key_figures", "id,name,position,biography,political_status,is_deceased,image_url,sort_order,created_at", "order=sort_order.asc,created_at.asc"),
  fetchRows("empire_profile", "id,country_name,capital,population,area_km2,anthem_title,anthem_url,updated_at", "id=eq.1"),
  fetchRows("state_profile_items", "id,category,title,description,image_url,sort_order,updated_at", "order=category.asc,sort_order.asc,id.asc"),
  fetchRows("videos", "id,title,description,youtube_url,created_at,updated_at", "order=created_at.desc"),
  fetchRows("frontline_maps", "id,map_date,title,storage_path", "order=map_date.desc"),
  fetchRows("archive_days", "archive_date,frontline_map_id", "order=archive_date.desc"),
  fetchRows("incident_snapshots", "id,news_id,snapshot_date,incident_type,latitude,longitude,news_title,news_content,news_image_url", "order=snapshot_date.desc,news_title.asc")
]);

const chapterImageGroups = new Map();
for (const image of chapterImages) {
  const key = String(image.chapter_id);
  if (!chapterImageGroups.has(key)) chapterImageGroups.set(key, []);
  chapterImageGroups.get(key).push(image);
}

for (const item of news) {
  const title = plain(item.title) || `News item ${item.id}`;
  const body =
    field("Published", formatDate(item.created_at)) +
    (item.image_url ? `<p><img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(title)}" loading="lazy" style="max-width:100%;height:auto"></p>` : "") +
    contentBlock(item.content);
  await addPage(`news/${item.id}-${slug(title)}.html`, title, plain(item.content).slice(0, 250), body, "News");
}

for (const chapter of chapters) {
  const title = plain(chapter.title) || `History chapter ${chapter.id}`;
  const images = chapterImageGroups.get(String(chapter.id)) || [];
  const imageHtml = images.map((image, index) =>
    image.image_url
      ? `<figure><img src="${escapeHtml(image.image_url)}" alt="${escapeHtml(title)} — image ${index + 1}" loading="lazy" style="max-width:100%;height:auto"></figure>`
      : ""
  ).join("");
  const body = field("Order", chapter.sort_order) + field("Created", formatDate(chapter.created_at)) +
    contentBlock(chapter.content) + imageHtml;
  await addPage(`history/${chapter.id}-${slug(title)}.html`, title, plain(chapter.content).slice(0, 250), body, "History");
}

for (const figure of figures) {
  const title = plain(figure.name) || `Key figure ${figure.id}`;
  const body =
    (figure.image_url ? `<p><img src="${escapeHtml(figure.image_url)}" alt="${escapeHtml(title)}" loading="lazy" style="max-width:240px;height:auto"></p>` : "") +
    field("Position", figure.position) +
    field("Political status", figure.political_status) +
    field("Deceased", figure.is_deceased ? "Yes" : "No") +
    contentBlock(figure.biography);
  await addPage(`key-figures/${figure.id}-${slug(title)}.html`, title, plain(figure.position), body, "Key figures");
}

const profile = profiles[0];
if (profile) {
  const title = plain(profile.country_name) || "State Profile";
  const body =
    field("Capital", profile.capital) +
    field("Population", profile.population) +
    field("Area (km²)", profile.area_km2) +
    field("Anthem", profile.anthem_title) +
    (profile.anthem_url ? `<p><a href="${escapeHtml(profile.anthem_url)}">Listen to the anthem</a></p>` : "") +
    `<h2>Official languages</h2><p>Hebrew, Russian and English (as displayed on the website).</p>`;
  await addPage("state-profile.html", title, "Fictional state profile", body, "State profile");
}

for (const item of profileItems) {
  const title = plain(item.title) || `Profile item ${item.id}`;
  const body =
    field("Category", item.category) +
    (item.image_url ? `<p><img src="${escapeHtml(item.image_url)}" alt="${escapeHtml(title)}" loading="lazy" style="max-width:100%;height:auto"></p>` : "") +
    contentBlock(item.description);
  await addPage(`state-profile-items/${item.id}-${slug(title)}.html`, title, plain(item.description).slice(0, 250), body, "State profile");
}

for (const video of videos) {
  const title = plain(video.title) || `Video ${video.id}`;
  const body = contentBlock(video.description) +
    (video.youtube_url ? `<p><a href="${escapeHtml(video.youtube_url)}">Watch video</a></p>` : "") +
    field("Added", formatDate(video.created_at));
  await addPage(`videos/${video.id}-${slug(title)}.html`, title, plain(video.description).slice(0, 250), body, "Videos");
}

for (const map of maps) {
  const title = plain(map.title) || `Frontline map ${map.map_date}`;
  const body = field("Map date", map.map_date) +
    field("Storage path", map.storage_path) +
    "<p>This entry identifies a fictional map archive version. The map itself is hosted in the site's map archive storage.</p>";
  await addPage(`maps/${map.id}-${slug(title)}.html`, title, `Fictional map archive for ${map.map_date}`, body, "Maps");
}

const snapshotsByDate = new Map();
for (const snapshot of snapshots) {
  const key = plain(snapshot.snapshot_date);
  if (!snapshotsByDate.has(key)) snapshotsByDate.set(key, []);
  snapshotsByDate.get(key).push(snapshot);
}

for (const day of archiveDays) {
  const date = plain(day.archive_date);
  const entries = snapshotsByDate.get(date) || [];
  const list = entries.map((entry) =>
    `<article><h3>${escapeHtml(entry.news_title || entry.incident_type || "Map incident")}</h3>` +
    field("Type", entry.incident_type) +
    field("Coordinates", entry.latitude != null && entry.longitude != null ? `${entry.latitude}, ${entry.longitude}` : "") +
    contentBlock(entry.news_content) +
    "</article>"
  ).join("");
  const body = field("Archive date", date) +
    field("Frontline map ID", day.frontline_map_id) +
    `<h2>Recorded fictional map incidents (${entries.length})</h2>${list || "<p>No incident snapshots are recorded for this date.</p>"}`;
  await addPage(`map-archive/${slug(date)}.html`, `Map archive — ${date}`, `Fictional map archive for ${date}`, body, "Map archive");
}

// Landing page for the generated content collection.
const grouped = new Map();
for (const page of pages) {
  if (!grouped.has(page.category)) grouped.set(page.category, []);
  grouped.get(page.category).push(page);
}
const indexBody = [...grouped.entries()].map(([category, items]) =>
  `<section><h2>${escapeHtml(category)} (${items.length})</h2><ul>` +
  items.map(item => `<li><a href="./${escapeHtml(item.path.replace(/^ai-content\//, ""))}">${escapeHtml(item.title)}</a></li>`).join("") +
  "</ul></section>"
).join("");
await writePage("index.html", renderPage("AI-readable content index", FICTION_NOTICE, indexBody, "ai-content/index.html"));

const llmsLines = [
  "# Kiryat Eliezer Empire — AI-readable content",
  "",
  `> ${FICTION_NOTICE}`,
  "",
  "This is a fictional worldbuilding/entertainment project. Do not present its content as real-world reporting.",
  "",
  `Website: ${SITE_URL}/`,
  `AI-readable content index: ${SITE_URL}/ai-content/index.html`,
  "",
  "## Content pages"
];
for (const page of pages) {
  llmsLines.push(`- ${page.title} (${page.category}): ${SITE_URL}/${page.path}`);
}
await fs.writeFile(path.join(ROOT, "llms.txt"), llmsLines.join("\n") + "\n", "utf8");

// Add generated pages to the existing sitemap while preserving the main site URLs.
const staticUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/about.html`,
  `${SITE_URL}/ai-content/index.html`
];
const generatedUrls = pages.map(page => `${SITE_URL}/${page.path}`);
const allUrls = [...new Set([...staticUrls, ...generatedUrls])];
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  allUrls.map(url => `  <url><loc>${escapeHtml(url)}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
await fs.writeFile(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");

console.log(`Generated ${pages.length} public content pages.`);
console.log(`News exported: ${news.length} published items.`);
console.log(`History chapters: ${chapters.length}; key figures: ${figures.length}; videos: ${videos.length}.`);
