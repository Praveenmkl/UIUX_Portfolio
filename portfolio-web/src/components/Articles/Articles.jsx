import { useEffect, useRef, useState } from "react";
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

function getSanityImageDimensions(value) {
  const assetRef = value?.asset?._ref;
  const dimensions = assetRef?.match(/-(\d+)x(\d+)-/);
  return dimensions ? { width: Number(dimensions[1]), height: Number(dimensions[2]) } : {};
}

function PortableImage({ value }) {
  const image = sanityImage(value);
  const dimensions = getSanityImageDimensions(value);
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  if (!image) return null;

  return (
    <figure className="portable-image">
      <button className="portable-image-open" type="button" onClick={() => setIsOpen(true)} aria-label={`Enlarge image${value.alt ? `: ${value.alt}` : ""}`}>
        <img src={image.width(1400).url()} alt={value.alt || ""} loading="lazy" {...dimensions} />
      </button>
      {value.caption && <figcaption>{value.caption}</figcaption>}
      <dialog className="portable-image-dialog" ref={dialogRef} aria-label={value.alt || value.caption || "Enlarged article image"} onClose={() => setIsOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
        <button className="portable-image-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close enlarged image">Close</button>
        <img src={image.width(2000).url()} alt={value.alt || ""} {...dimensions} />
        {value.caption && <p>{value.caption}</p>}
      </dialog>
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
  const articleRef = useRef(null);
  const headerRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    const article = articleRef.current;
    const header = headerRef.current;
    const status = statusRef.current;
    if (!slug || state.status !== "ready" || !article || !header || !status) return;

    let frame = 0;
    let visible = false;
    const progressFill = status.querySelector(".article-status-track span");
    const progressValue = status.querySelector(".article-status-percent");
    const progressBar = status.querySelector(".article-status-track");
    const update = () => {
      frame = 0;
      const rect = article.getBoundingClientRect();
      const nav = document.querySelector(".site-header");
      const navBottom = nav?.getBoundingClientRect().bottom ?? 0;
      status.style.top = `${navBottom}px`;
      const start = rect.top + window.scrollY;
      const distance = Math.max(0, rect.height - window.innerHeight);
      const progress = distance ? Math.min(1, Math.max(0, (window.scrollY - start) / distance)) : (window.scrollY >= start ? 1 : 0);
      const percentage = Math.round(progress * 100);
      progressFill.style.transform = `scaleX(${progress})`;
      progressValue.textContent = `${percentage}%`;
      progressBar.setAttribute("aria-valuenow", String(percentage));
      const shouldShow = header.getBoundingClientRect().bottom <= navBottom;
      if (shouldShow !== visible) {
        visible = shouldShow;
        status.classList.toggle("is-visible", visible);
        status.setAttribute("aria-hidden", String(!visible));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(article);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [slug, state.status, state.article]);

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
    const coverDimensions = getSanityImageDimensions(article.mainImage);
    return (
      <section className={`shell page-section article-detail${article.language === "si" ? " article-detail--sinhala" : ""}`}>
        <div className="page-divider" />
        <div className="article-status" ref={statusRef} aria-hidden="true">
          <div className="article-status-row">
            <span className="article-status-title" title={article.title}>{article.title || "Untitled article"}</span>
            <span className="article-status-label">Article progress</span>
            <span className="article-status-percent">0%</span>
          </div>
          <div className="article-status-track" role="progressbar" aria-label="Article scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span /></div>
        </div>
        <ArticleLink className="article-back" to="/articles"><span className="article-nav-arrow" aria-hidden="true">&#8592;</span>Back to Articles</ArticleLink>
        <article ref={articleRef}>
          <header className="article-detail-header" ref={headerRef}>
            <ArticleMeta article={article} detailed />
            <h1 className="article-detail-title">{article.title || "Untitled article"}</h1>
            {article.excerpt && <p className="article-detail-lead">{article.excerpt}</p>}
            {article.author?.name && <p className="article-author">By {article.author.name}</p>}
            {image && <figure className="article-cover"><img src={image.width(1600).url()} alt={article.mainImage.alt || article.title || ""} fetchPriority="high" {...coverDimensions}/>{article.mainImage.caption && <figcaption>{article.mainImage.caption}</figcaption>}</figure>}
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
