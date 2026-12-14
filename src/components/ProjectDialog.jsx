import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";

export default function ProjectDialog({
  project,
  index,
  total,
  onClose,
  onNavigate,
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(project.updatedAt));
  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="project-dialog-shell">
        <header className="project-dialog-header">
          <span className="dialog-eyebrow">
            SELECTED WORK / {String(index + 1).padStart(2, "0")} OF{" "}
            {String(total).padStart(2, "0")}
          </span>
          <div className="dialog-navigation">
            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous project details"
                  onClick={() => onNavigate(-1)}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next project details"
                  onClick={() => onNavigate(1)}
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}
            <button
              type="button"
              className="dialog-close"
              onClick={onClose}
              aria-label="Close project details"
              autoFocus
            >
              <X size={22} />
              <span>Close</span>
            </button>
          </div>
        </header>
        <div className="project-dialog-heading">
          <span className="dialog-eyebrow">
            {project.category} / WEB APPLICATION
          </span>
          <h2 id="project-dialog-title">
            {project.name}
            <span className="accent">.</span>
          </h2>
          <p>A closer look at the build.</p>
        </div>
        <div className="project-dialog-grid">
          <div className="dialog-project-preview">
            <div className="preview-browser-bar">
              <span className="browser-dots" aria-hidden="true">
                ● ● ●
              </span>
              <span>{new URL(project.live).hostname}</span>
              <ArrowUpRight size={15} />
            </div>
            <img
              src={project.image}
              alt={project.imageAlt}
              width="1440"
              height="900"
              style={{ objectFit: project.imageFit ?? "contain" }}
            />
          </div>
          <div className="dialog-project-info">
            <span className="dialog-eyebrow">THE IDEA & THE BUILD</span>
            <p className="dialog-project-description">{project.description}</p>
            <dl className="dialog-project-facts">
              <div>
                <dt>Discipline</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Last updated</dt>
                <dd>
                  <time dateTime={project.updatedAt}>{date}</time>
                </dd>
              </div>
            </dl>
            <h3>Built with</h3>
            <div className="project-tags">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="dialog-project-links">
              <a
                className="button primary"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Visit live website
                <ArrowUpRight size={18} />
              </a>
              <a
                className="button secondary"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                Source code
              </a>
            </div>
            <p className="dialog-footnote">
              EXPLORE THE EXPERIENCE. LOOK UNDER THE HOOD.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
