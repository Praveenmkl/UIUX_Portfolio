import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const projectId = process.env.SANITY_PROJECT_ID || "qq29b577";
const dataset = process.env.SANITY_DATASET || "production";
const siteUrl = (process.env.SITE_URL || "https://praveenkalansooriya.cv").replace(/\/$/, "");
const root = process.cwd();
const dist = path.join(root, "dist");
const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: true });
const builder = imageUrlBuilder(client);

const fields = `
  _id, title, "slug": slug.current, language, excerpt, publishedAt,
  readingTimeMinutes, seo, mainImage{..., asset->}, "categories": categories[]->title,
  "author": author->{name, "slug": slug.current, image{..., asset->}}, body[]{..., asset->}
`;
const query = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && (!defined(publishedAt) || publishedAt <= now())] | order(publishedAt desc){${fields}}`;

const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const imageUrl = (image, width = 1600) => image?.asset ? builder.image(image).width(width).auto("format").url() : "";

function renderInline(children = [], markDefs = []) {
  return children.map((child) => {
    if (child._type !== "span") return "";
    let text = esc(child.text);
    for (const mark of child.marks || []) {
      if (mark === "strong") text = `<strong>${text}</strong>`;
      else if (mark === "em") text = `<em>${text}</em>`;
      else {
        const def = markDefs.find((item) => item._key === mark);
        if (def?._type === "link" && /^https?:\/\//i.test(def.href || "")) text = `<a href="${esc(def.href)}" rel="noopener noreferrer">${text}</a>`;
      }
    }
    return text;
  }).join("");
}

function renderPortableText(blocks = []) {
  const output = [];
  let list = null;
  const closeList = () => { if (list) output.push(`</${list}>`); list = null; };
  for (const block of blocks) {
    if (block._type === "image") {
      closeList();
      const src = imageUrl(block, 1400);
      if (src) output.push(`<figure><img src="${esc(src)}" alt="${esc(block.alt || "")}" loading="lazy">${block.caption ? `<figcaption>${esc(block.caption)}</figcaption>` : ""}</figure>`);
      continue;
    }
    if (block._type !== "block") { closeList(); continue; }
    if (block.listItem === "bullet") {
      if (list !== "ul") { closeList(); list = "ul"; output.push("<ul>"); }
      output.push(`<li>${renderInline(block.children, block.markDefs)}</li>`);
      continue;
    }
    closeList();
    const content = renderInline(block.children, block.markDefs);
    const tag = ({ h1: "h2", h2: "h2", h3: "h3", h4: "h4", blockquote: "blockquote" })[block.style] || "p";
    output.push(`<${tag}>${content}</${tag}>`);
  }
  closeList();
  return output.join("\n");
}

function renderArticle(article) {
  const title = article.seo?.title || article.title || "Article";
  const description = article.seo?.description || article.excerpt || "";
  const canonical = `${siteUrl}/articles/${encodeURIComponent(article.slug)}`;
  const cover = imageUrl(article.mainImage, 1600);
  const cards = article.categories?.filter(Boolean).map((category) => `<span class="article-category">${esc(category)}</span>`).join(" ") || "";
  const mins = Number(article.readingTimeMinutes);
  const readingTime = Number.isFinite(mins) && mins > 0 ? `${mins} min read` : "";
  const pageTitle = `${title} — Praveen Kalansooriya`;
  const html = renderPortableText(article.body);
  const lang = article.language === "si" ? "si" : "en";
  const body = `<main class="shell page-section article-detail"><div class="page-divider"></div><a class="article-back" href="/articles">← All articles</a><article><header class="article-detail-header"><div class="article-meta">${cards}<span class="article-readtime">${esc(readingTime)}</span></div><h1 class="page-title">${esc(article.title || "Untitled article")}</h1>${article.excerpt ? `<p class="page-lead">${esc(article.excerpt)}</p>` : ""}${cover ? `<figure class="article-cover"><img src="${esc(cover)}" alt="${esc(article.mainImage?.alt || article.title || "")}"></figure>` : ""}</header><div class="portable-text">${html}</div></article></main>`;
  return { slug: article.slug, lang, title: pageTitle, description, canonical, cover, body };
}

const articles = await client.fetch(query);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const articlesDirectory = path.join(dist, "articles");
await rm(articlesDirectory, { recursive: true, force: true });
await mkdir(articlesDirectory, { recursive: true });
for (const article of articles) {
  if (!article.slug) continue;
  const rendered = renderArticle(article);
  const metadata = [
    `<title>${esc(rendered.title)}</title>`,
    `<meta name="description" content="${esc(rendered.description)}">`,
    `<link rel="canonical" href="${esc(rendered.canonical)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${esc(rendered.title)}">`,
    `<meta property="og:description" content="${esc(rendered.description)}">`,
    `<meta property="og:url" content="${esc(rendered.canonical)}">`,
    rendered.cover ? `<meta property="og:image" content="${esc(rendered.cover)}">` : "",
    `<meta name="twitter:card" content="${rendered.cover ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${esc(rendered.title)}">`,
    `<meta name="twitter:description" content="${esc(rendered.description)}">`,
    rendered.cover ? `<meta name="twitter:image" content="${esc(rendered.cover)}">` : "",
  ].filter(Boolean).join("\n  ");
  const page = template.replace('<html lang="en">', `<html lang="${rendered.lang}">`).replace(/<title>.*?<\/title>/s, metadata).replace('<div id="root"></div>', `<div id="root">${rendered.body}</div>`);
  const output = path.join(dist, "articles", article.slug, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, page, "utf8");
}
console.log(`Generated ${articles.length} published article page(s).`);
