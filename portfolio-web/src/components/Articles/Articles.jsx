import { useEffect, useState } from "react";
import { PortableText } from "@portabletext/react";
import {
  publishedArticlesQuery,
  publishedArticleBySlugQuery,
  sanityClient,
  sanityImage,
} from "../../lib/sanity.js";
import "./Articles.css";

const initialState = { status: "loading", articles: [], article: null };

function useArticles(slug) {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    let active = true;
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
      if (active) setState({ status: "error", articles: [], article: null });
    });

    return () => { active = false; };
  }, [slug]);

  return state;
}

function formatDate(value, language = "en") {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(language === "si" ? "si-LK" : "en", {
    year: "numeric", month: "long", day: "numeric",
  }).format(date);
}

function PortableImage({ value }) {
  const image = sanityImage(value);
  if (!image) return null;
  return (
    <figure>
      <img src={image.width(1400).url()} alt={value.alt || ""} loading="lazy" />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
}

const portableComponents = {
  types: { image: PortableImage },
  marks: {
    link: ({ value, children }) => (
      <a href={value?.href} rel={/^https?:/i.test(value?.href || "") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    ),
  },
  block: { h1: ({ children }) => <h2>{children}</h2> },
};

function ArticleLink({ to, className, children, ...props }) {
  return <a href={to} className={className} {...props}>{children}</a>;
}

function ArticleMeta({ article, detailed = false }) {
  const date = formatDate(article.publishedAt, article.language);
  const minutes = Number(article.readingTimeMinutes);
  return (
    <div className={`article-meta${detailed ? " article-meta--detail" : ""}`}>
      {article.categories?.filter(Boolean).map((category) => (
        <span className="article-category" key={category}>{category}</span>
      ))}
      {date && <time className="article-date" dateTime={article.publishedAt}>{date}</time>}
      {minutes > 0 && <span className="article-readtime">{detailed && article.categories?.filter(Boolean).length ? <span className="article-meta-separator" aria-hidden="true">·</span> : null}{minutes} min read</span>}
    </div>
  );
}

function StateMessage({ title, copy, action }) {
  return (
    <div className="article-state" role="status">
      <h2 className="article-state-title">{title}</h2>
      {copy && <p>{copy}</p>}
      {action}
    </div>
  );
}

export default function Articles({ slug = null }) {
  const state = useArticles(slug);

  useEffect(() => {
    if (!slug || !state.article) return;
    document.title = `${state.article.seo?.title || state.article.title || "Article"} — Praveen Kalansooriya`;
  }, [slug, state.article]);

  if (state.status === "loading") {
    return <section className="shell page-section articles-page"><div className="page-divider"/><StateMessage title="Loading articles…"/></section>;
  }
  if (state.status === "error") {
    return <section className="shell page-section articles-page"><div className="page-divider"/><StateMessage title="Articles are temporarily unavailable." copy="Please try again shortly."/></section>;
  }

  if (slug) {
    const article = state.article;
    if (!article) {
      return <section className="shell page-section articles-page"><div className="page-divider"/><StateMessage title="Article not found." action={<ArticleLink className="article-back" to="/articles"><span className="article-nav-arrow" aria-hidden="true">&#8592;</span>Back to Articles</ArticleLink>}/></section>;
    }
    const image = sanityImage(article.mainImage);
    return (
      <section className={`shell page-section article-detail${article.language === "si" ? " article-detail--sinhala" : ""}`}>
        <div className="page-divider" />
        <ArticleLink className="article-back" to="/articles"><span className="article-nav-arrow" aria-hidden="true">&#8592;</span>Back to Articles</ArticleLink>
        <article>
          <header className="article-detail-header">
            <ArticleMeta article={article} detailed />
            <h1 className="article-detail-title">{article.title || "Untitled article"}</h1>
            {article.excerpt && <p className="article-detail-lead">{article.excerpt}</p>}
            {article.author?.name && <p className="article-author">By {article.author.name}</p>}
            {image && <figure className="article-cover"><img src={image.width(1600).url()} alt={article.mainImage.alt || article.title || ""} fetchPriority="high"/>{article.mainImage.caption && <figcaption>{article.mainImage.caption}</figcaption>}</figure>}
          </header>
          <div className="portable-text"><PortableText value={article.body || []} components={portableComponents}/></div>
        </article>
      </section>
    );
  }

  return (
    <section className="shell page-section articles-page" aria-labelledby="articles-heading">
      <div className="page-divider"/>
      <header className="articles-heading">
        <p className="page-eyebrow">Articles</p>
        <h1 className="page-title" id="articles-heading">Design Notes</h1>
        <p className="page-lead">Sharing ideas on UX and UI design, design thinking, and the lessons learned along the way.</p>
      </header>
      {!state.articles.length ? (
        <div className="article-list-empty">
          <StateMessage title="No articles yet." copy="New design notes will appear here when they’re published."/>
        </div>
      ) : (
        <div className="articles-grid">
          {state.articles.map((article) => {
            const image = sanityImage(article.mainImage);
            return (
              <article className="article-card" key={article._id}>
                <ArticleLink className="article-card-media" to={`/articles/${article.slug}`} aria-label={`Read ${article.title || "article"}`}>
                  {image ? <img className="article-card-image" src={image.width(900).height(560).fit("crop").url()} alt={article.mainImage.alt || article.title || ""} loading="lazy" width="900" height="560"/> : <span className="article-card-placeholder" aria-hidden="true"/>}
                </ArticleLink>
                <div className="article-card-content">
                  <ArticleMeta article={article}/>
                  <h2 className="article-title"><ArticleLink to={`/articles/${article.slug}`}>{article.title || "Untitled article"}</ArticleLink></h2>
                  {article.excerpt && <p className="article-excerpt">{article.excerpt}</p>}
                  <ArticleLink className="article-read-link" to={`/articles/${article.slug}`}>Read article <span className="article-nav-arrow" aria-hidden="true">&#8594;</span></ArticleLink>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
