import { Fragment } from "react";
import { APP_ROUTES, shouldInterceptLinkClick } from "../../utils/router.js";
import "../../styles/fm-sinhala.css";

/**
 * Interactive portfolio showcase card linking to the full-page project showcase route.
 */
export default function WorkCard({ project, onOpenProject }) {
  const projectHref = `${APP_ROUTES.WORK}/${project.id}`;

  function handleClick(event) {
    if (onOpenProject && shouldInterceptLinkClick(event)) {
      event.preventDefault();
      onOpenProject(projectHref);
    }
  }

  return (
    <article className="work-card">
      <div className="work-card-media">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt || project.title}
            className="work-card-image"
            loading="lazy"
          />
        ) : (
          <div className="work-card-fallback">
            <span className="work-card-fallback-badge">{project.category}</span>
            <strong className="work-card-fallback-title">
              {project.fallbackTitle || project.title}
            </strong>
            <p className="work-card-fallback-note">
              Add <code>{project.fallbackAssetHint || "project-thumbnail.webp"}</code> to{" "}
              <code>src/assets/</code> to display the full mockup preview.
            </p>
          </div>
        )}
      </div>

      <div className="work-card-body">
        <h2 className="work-card-title">
          <a
            href={projectHref}
            className="work-card-trigger"
            onClick={handleClick}
          >
            {project.title.split(".lk").map((part, index, parts) => (
              <Fragment key={index}>
                {part}
                {index < parts.length - 1 && (
                  <span className="fm-domain">.lk</span>
                )}
              </Fragment>
            ))}
          </a>
        </h2>
        <p className="work-card-subtitle">{project.subtitle}</p>
        <p className="work-card-category">{project.category}</p>
      </div>
    </article>
  );
}
