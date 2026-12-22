import { useEffect, useState } from "react";
import { PortableText } from "@portabletext/react";
import { publishedArticlesQuery, publishedArticleBySlugQuery, sanityClient, sanityImage } from "../../lib/sanity.js";
import "./Articles.css";

const initialState = { status: "loading", articles: [], article: null };

function useArticles(slug) {
  const [state, setState] = useState(initialState);
  useEffect(() => {
    let active = true;
    setState(initialState);
    const request = slug
      ? sanityClient.fetch(publishedArticleBySlugQuery, { slug })
      : sanityClient.fetch(publishedArticlesQuery);
    request.then((data) => {
      if (!active) return;
      setState(slug
        ? { status: data ? "ready" : "missing", article: data, articles: [] }
        : { status: "ready", articles: data || [], article: null });
    }).catch((error) => {
      console.error("Unable to load published Sanity articles", error);
      if (active) setState({ status: "error", articles: [], article: null, error });
    });
    return () => { active = false; };
  }, [slug]);
  return state;
}

function PortableImage({ value }) {
  const image = sanityImage(value);
  if (!image) return null;
  return <figure><img src={image.width(1400).url()} alt={value.alt || ""} loading="lazy" />{value.caption && <figcaption>{value.caption}</figcaption>}</figure>;
}

const portableComponents = {
  types: { image: PortableImage },
  marks: { link: ({ value, children }) => <a href={value?.href} rel="noopener noreferrer">{children}</a> },
  block: { h1: ({ children }) => <h2>{children}</h2> },
};

function ArticleLink({ to, className, children, ...props }) {
  return <a href={to} className={className} {...props}>{children}</a>;
}

function Meta({ article }) {
  const minutes = Number(article.readingTimeMinutes);
  return <div className="article-meta">{article.categories?.filter(Boolean).map((category) => <span className="article-category" key={category}>{category}</span>)}{minutes > 0 && <span className="article-readtime">{minutes} min read</span>}</div>;
}

export default function Articles({ slug = null }) {
  const state = useArticles(slug);
  useEffect(() => {
    if (!slug || !state.article) return;
    const title = state.article.seo?.title || state.article.title;
    if (title) document.title = `${title} — Praveen Kalansooriya`;
  }, [slug, state.article]);

  if (state.status === "loading") return <section className="shell page-section"><div className="page-divider"/><p className="articles-message" role="status">Loading articles…</p></section>;
  if (state.status === "error") return <section className="shell page-section"><div className="page-divider"/><div className="page-empty"><h1 className="page-empty-title">Articles are temporarily unavailable.</h1><p className="page-empty-copy">Please try again shortly.</p></div></section>;

  if (slug) {
    const article = state.article;
    if (!article) return <section className="shell page-section"><div className="page-divider"/><div className="page-empty"><h1 className="page-empty-title">Article not found.</h1><ArticleLink className="article-back" to="/articles">Back to articles</ArticleLink></div></section>;
    const image = sanityImage(article.mainImage);
    return <section className="shell page-section article-detail"><div className="page-divider"/><ArticleLink className="article-back" to="/articles">← All articles</ArticleLink><article><header className="article-detail-header"><Meta article={article}/><h1 className="page-title">{article.title || "Untitled article"}</h1>{article.excerpt && <p className="page-lead">{article.excerpt}</p>}{image && <figure className="article-cover"><img src={image.width(1600).url()} alt={article.mainImage.alt || article.title || ""}/></figure>}</header><div className="portable-text"><PortableText value={article.body || []} components={portableComponents}/></div></article></section>;
  }

  if (!state.articles.length) return <section className="shell page-section page-section--empty"><div className="page-divider"/><div className="page-empty-wrap"><div className="page-empty"><p className="page-empty-eyebrow">Articles</p><h1 className="page-empty-title">Coming soon.</h1><p className="page-empty-copy">Writing on UI/UX craft and product design will be shared here shortly.</p></div></div></section>;
  return <section className="shell page-section" aria-labelledby="articles-heading"><div className="page-divider"/><header className="page-header"><p className="page-eyebrow">Articles</p><h1 className="page-title" id="articles-heading">Thoughts on interface craft and usability.</h1><p className="page-lead">Notes on visual hierarchy, product UX, and designing trustworthy digital experiences.</p></header><div className="articles-grid">{state.articles.map((article) => { const image = sanityImage(article.mainImage); return <article className="article-card" key={article._id}>{image && <ArticleLink to={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}><img className="article-card-image" src={image.width(900).height(560).fit("crop").url()} alt={article.mainImage.alt || article.title || ""}/></ArticleLink>}<div className="article-card-content"><Meta article={article}/><h2 className="article-title"><ArticleLink to={`/articles/${article.slug}`}>{article.title || "Untitled article"}</ArticleLink></h2>{article.excerpt && <p className="article-excerpt">{article.excerpt}</p>}<ArticleLink className="article-toggle" to={`/articles/${article.slug}`}>Read article</ArticleLink></div></article>; })}</div></section>;
}
