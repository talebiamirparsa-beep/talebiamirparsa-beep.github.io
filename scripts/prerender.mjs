// بعد از `vite build` اجرا می‌شود و برای هر صفحه یک فایل index.html واقعی می‌سازد
// (عنوان، توضیح، canonical، hreflang، sitemap.xml، robots.txt و 404.html).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE = (process.env.SITE_URL || "https://sravip.com").replace(/\/+$/, "");
const LOCALES = ["fa", "ar"];

async function loadEsbuild() {
  try {
    const m = await import("esbuild");
    return m.build ? m : m.default;
  } catch {
    // esbuild جزو وابستگی‌های vite است؛ از مسیر خود vite پیدایش می‌کنیم.
    const viteEntry = fileURLToPath(import.meta.resolve("vite"));
    return createRequire(viteEntry)("esbuild");
  }
}

async function loadData() {
  const esbuild = await loadEsbuild();
  const outfile = path.join(root, "node_modules", ".prerender", "seo-entry.mjs");
  await esbuild.build({
    entryPoints: [path.join(root, "scripts", "seo-entry.ts")],
    outfile,
    bundle: true,
    platform: "node",
    format: "esm",
    packages: "external",
    jsx: "automatic",
    alias: {
      "@shared": path.join(root, "shared"),
      "@": path.join(root, "client", "src"),
    },
    logLevel: "silent",
  });
  return import(pathToFileURL(outfile).href + "?t=" + Date.now());
}

const esc = s =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const urlOf = (locale, route) => `${SITE}/${locale}/${route ? route + "/" : ""}`;

const data = await loadData();
const {
  dictionary,
  products,
  productSlug,
  families,
  articles,
  partTypes,
} = data;

if (!fs.existsSync(path.join(dist, "index.html"))) {
  console.error("dist/index.html پیدا نشد؛ اول `vite build` را اجرا کنید.");
  process.exit(1);
}
// اگر اسکریپت دوباره روی همان dist اجرا شود، تگ‌های اضافه‌ی دفعه‌ی قبل را پاک می‌کنیم.
const template = fs
  .readFileSync(path.join(dist, "index.html"), "utf8")
  .replace(/\s*<meta\s+http-equiv=["']refresh["'][^>]*>/gi, "")
  .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, "")
  .replace(/\s*<meta\s+name=["']robots["'][^>]*>/gi, "");

// ---------- ساخت فهرست صفحه‌ها ----------
const published = products.filter(p => p.publicationStatus === "published");
const pages = []; // { route, meta: { fa:{...}, ar:{...} } }

function add(route, build) {
  const meta = {};
  for (const locale of LOCALES) meta[locale] = build(locale, dictionary[locale]);
  pages.push({ route, meta });
}

const withSite = (t, title) => `${title} | SRA — ${t.company}`;

add("", (l, t) => ({
  title:
    l === "fa"
      ? `SRA — ${t.company} | چکش سنگ‌شکن و قطعات ضدسایش`
      : `SRA — ${t.company} | مطارق الكسارات وقطع مقاومة للتآكل`,
  description: t.heroDesc,
  h1: `SRA — ${t.company}`,
}));
add("products", (l, t) => ({
  title: withSite(t, t.products),
  description: t.catalogDesc,
  h1: t.products,
  list: published.map(p => ({
    href: `/${l}/products/${productSlug(p)}/`,
    label: p.name[l],
  })),
}));
add("alloys", (l, t) => ({
  title: withSite(t, t.alloys),
  description: t.catalogDesc,
  h1: t.alloys,
  list: families.map(f => ({ href: `/${l}/alloys/${f.id}/`, label: f.name[l] })),
}));
for (const f of families) {
  add(`alloys/${f.id}`, (l, t) => ({
    title: withSite(t, f.name[l]),
    description: f.description[l],
    h1: f.name[l],
    list: f.grades
      .filter(g => g.publicationStatus === "published")
      .map(g => ({ href: `/${l}/alloys/${f.id}/${g.slug}/`, label: g.name[l] })),
  }));
  for (const g of f.grades.filter(x => x.publicationStatus === "published")) {
    add(`alloys/${f.id}/${g.slug}`, (l, t) => ({
      title: withSite(t, `${g.name[l]} — ${f.name[l]}`),
      description: f.description[l],
      h1: g.name[l],
    }));
  }
}
add("about", (l, t) => ({
  title: withSite(t, t.about),
  description: t.introDesc,
  h1: t.about,
}));
add("capabilities", (l, t) => ({
  title: withSite(t, t.capabilities),
  description: t.productionDesc,
  h1: t.capabilities,
}));
add("articles", (l, t) => ({
  title: withSite(t, t.articles),
  description: t.journalDesc,
  h1: t.articles,
  list: articles.map(a => ({
    href: `/${l}/articles/${a.id}/`,
    label: a.title[l],
  })),
}));
for (const a of articles) {
  add(`articles/${a.id}`, (l, t) => ({
    title: withSite(t, a.title[l]),
    description: a.summary[l],
    h1: a.title[l],
    image: a.image,
    type: "article",
  }));
}
add("contact", (l, t) => ({
  title: withSite(t, t.contact),
  description: t.contactDesc,
  h1: t.contact,
}));
add("quote", (l, t) => ({
  title: withSite(t, t.quote ?? t.contact),
  description: t.quoteDesc,
  h1: t.quote ?? t.contact,
}));
for (const p of published) {
  const slug = productSlug(p);
  add(`products/${slug}`, (l, t) => {
    const typeName = partTypes.find(x => x.id === p.type)?.name[l];
    return {
      title: withSite(t, p.name[l]),
      description: [p.name[l], typeName, p.description[l]]
        .filter(Boolean)
        .join(" — "),
      h1: p.name[l],
      image: p.image,
      back: { href: `/${l}/products/`, label: t.products },
    };
  });
}

// ---------- ساخت HTML هر صفحه ----------
const orgLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SRA — صنایع ریختگری البرز",
  url: SITE + "/",
}).replace(/</g, "\\u003c");

function render(locale, page) {
  const m = page.meta[locale];
  const canonical = urlOf(locale, page.route);
  const alt = l =>
    `<link rel="alternate" hreflang="${l}" href="${urlOf(l, page.route)}" />`;
  const image = m.image
    ? m.image.startsWith("http")
      ? m.image
      : SITE + (m.image.startsWith("/") ? m.image : "/" + m.image)
    : `${SITE}/images/foundry.webp`;
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    alt("fa"),
    alt("ar"),
    `<link rel="alternate" hreflang="x-default" href="${urlOf("fa", page.route)}" />`,
    `<meta property="og:type" content="${m.type || "website"}" />`,
    `<meta property="og:site_name" content="SRA — ${esc(dictionary[locale].company)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:locale" content="${locale === "fa" ? "fa_IR" : "ar_AR"}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    `<script type="application/ld+json">${orgLd}</script>`,
  ].join("\n    ");

  const t = dictionary[locale];
  const nav = [
    ["", t.home],
    ["products", t.products],
    ["alloys", t.alloys],
    ["capabilities", t.capabilities],
    ["about", t.about],
    ["articles", t.articles],
    ["contact", t.contact],
  ]
    .map(([r, label]) => `<a href="/${locale}/${r ? r + "/" : ""}">${esc(label)}</a>`)
    .join(" · ");
  const list = m.list?.length
    ? `<ul>${m.list.map(i => `<li><a href="${i.href}">${esc(i.label)}</a></li>`).join("")}</ul>`
    : "";
  const back = m.back
    ? `<p><a href="${m.back.href}">${esc(m.back.label)}</a></p>`
    : "";
  const body = `<div style="max-width:960px;margin:0 auto;padding:24px"><nav>${nav}</nav><h1>${esc(m.h1)}</h1><p>${esc(m.description)}</p>${list}${back}</div>`;

  let html = template
    .replace(/<html\b[^>]*>/i, `<html lang="${locale}" dir="rtl">`)
    .replace(/<meta\s+name=["']description["'][\s\S]*?\/>/i, "")
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, head)
    .replace(/<div\s+id=(["'])root\1\s*><\/div>/i, `<div id="root">${body}</div>`);
  return html;
}

let count = 0;
const sitemapUrls = [];
for (const page of pages) {
  for (const locale of LOCALES) {
    const dir = path.join(dist, locale, ...page.route.split("/").filter(Boolean));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), render(locale, page));
    count++;
  }
  sitemapUrls.push(page.route);
}

// ---------- ریشه: هدایت به /fa/ ----------
const rootHead = [
  `<link rel="canonical" href="${SITE}/fa/" />`,
  `<meta http-equiv="refresh" content="0; url=/fa/" />`,
].join("\n    ");
fs.writeFileSync(
  path.join(dist, "index.html"),
  template.replace(/<\/head>/i, `    ${rootHead}\n  </head>`)
);

// ---------- 404 ----------
fs.writeFileSync(
  path.join(dist, "404.html"),
  template.replace(
    /<\/head>/i,
    `    <meta name="robots" content="noindex" />\n  </head>`
  )
);

// ---------- sitemap و robots ----------
const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  sitemapUrls
    .flatMap(route =>
      LOCALES.map(
        l =>
          `  <url><loc>${urlOf(l, route)}</loc><lastmod>${today}</lastmod>` +
          LOCALES.map(
            a =>
              `<xhtml:link rel="alternate" hreflang="${a}" href="${urlOf(a, route)}"/>`
          ).join("") +
          `</url>`
      )
    )
    .join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

// ---------- هشدار برای عکس‌های محصولی که فایلشان نیست ----------
const missing = new Set();
for (const p of published)
  for (const img of p.images ?? [p.image])
    if (
      img?.startsWith("/") &&
      !fs.existsSync(path.join(root, "client", "public", img))
    )
      missing.add(img);
if (missing.size)
  console.warn("هشدار: این عکس‌ها در client/public وجود ندارند:\n  " + [...missing].join("\n  "));

console.log(`prerender: ${count} صفحه + sitemap.xml + robots.txt + 404.html ساخته شد (${SITE})`);
