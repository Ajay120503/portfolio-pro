import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import FlexCarousel from "./react-bits/FlexCarousel";
import DepthCarousel from "./react-bits/DepthCarousel";
import ProjectDialog from "./ProjectDialog";
import Reveal from "./Reveal";
const filters = [
  "All projects",
  ...new Set(projects.map((project) => project.category)),
];
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export default function Projects() {
  const [filter, setFilter] = useState("All projects");
  const [featured, setFeatured] = useState(0);
  const [depthActive, setDepthActive] = useState(0);
  const [selected, setSelected] = useState(null);
  const [width, setWidth] = useState(1000);
  const containerRef = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);
  const filtered = projects.filter(
    (project) => filter === "All projects" || project.category === filter,
  );
  const images = filtered.map((project) => ({
    src: project.image,
    title: project.name,
    alt: project.imageAlt,
    subtitle: project.category,
  }));
  const openProject = (index) => setSelected(index);
  return (
    <section id="projects" className="section work-section">
      <div className="container" ref={containerRef}>
        <Reveal className="section-label">
          <span>02 / SELECTED WORK</span>
          <span>IDEAS, BROUGHT TO LIFE</span>
        </Reveal>
        <Reveal className="section-heading">
          <h2>
            Less talk.
            <br />
            <span className="serif accent">More building.</span>
          </h2>
          <p>
            Recent builds and earlier explorations.
            <br />
            Ordered by the latest GitHub update, newest first.
          </p>
        </Reveal>
        <div className="project-filters" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => {
                setFilter(item);
                setFeatured(0);
                setDepthActive(0);
              }}
              aria-pressed={item === filter}
              className={filter === item ? "selected" : ""}
            >
              {item}
              {item === "All projects" && (
                <span>{projects.length.toString().padStart(2, "0")}</span>
              )}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          Showing {filtered.length} of {projects.length} projects
        </p>
        <div className="gallery-heading">
          <div>
            <span className="gallery-eyebrow">01 / THE VISUAL INDEX</span>
            <h3>A first look.</h3>
          </div>
          <button
            type="button"
            className="gallery-open"
            onClick={() => openProject(featured)}
            data-cursor-label="OPEN CASE STUDY"
          >
            Open {filtered[featured]?.name || filtered[0].name}
            <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="project-carousel-stage">
          <FlexCarousel
            key={filter}
            items={images}
            intro="none"
            fit="widescreen"
            cardHeight={width < 600 ? 0.48 : 0.58}
            gap={width < 600 ? 16 : 28}
            radius={14}
            bend={0.08}
            dispersion={0.08}
            captureWheel={false}
            focusOnClick={false}
            selectOnClick
            controls
            onChange={setFeatured}
            onSelect={openProject}
          />
        </div>
        <div className="carousel-instructions">
          <span>CLICK ANY PROJECT TO EXPLORE</span>
          <span>Drag or use ← → keys</span>
        </div>
        <div className="gallery-heading depth-gallery-heading">
          <div>
            <span className="gallery-eyebrow">02 / GO A LITTLE DEEPER</span>
            <h3>Built, layer by layer.</h3>
          </div>
          <p>
            {String(depthActive + 1).padStart(2, "0")} /{" "}
            {String(filtered.length).padStart(2, "0")}
          </p>
        </div>
        <div className="project-depth-stage">
          <DepthCarousel
            key={filter}
            items={filtered.map((project) => ({
              ...project,
              title: project.name,
            }))}
            cardWidth={Math.min(540, width - 32)}
            cardHeight={width < 600 ? 420 : 500}
            depth={110}
            spread={width < 600 ? 55 : 150}
            tilt={18}
            visibleCards={3}
            falloff={0.14}
            blur={1.2}
            tint="#151a12"
            radius={18}
            showIndicators={false}
            onChange={setDepthActive}
            onItemClick={(_, index) => openProject(index)}
            renderItem={(project) => (
              <article className="project-card depth-project-card">
                <div
                  className={`project-image project-color-${projects.findIndex((item) => item.name === project.name) % 4}`}
                >
                  <div className="project-image-top">
                    <span>{project.category.toUpperCase()}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    width="1440"
                    height="900"
                    draggable={false}
                    style={{ objectFit: project.imageFit ?? "cover" }}
                  />
                </div>
                <div className="project-body">
                  <div className="project-title">
                    <h3>{project.name}</h3>
                    <span>↗</span>
                  </div>
                  <p className="project-date">
                    Updated{" "}
                    <time dateTime={project.updatedAt}>
                      {dateFormat.format(new Date(project.updatedAt))}
                    </time>
                  </p>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="depth-card-cta">
                    Explore project <ArrowUpRight size={17} />
                  </div>
                </div>
              </article>
            )}
          />
          <span className="depth-gallery-status" aria-live="polite">
            {filtered[depthActive]?.name || filtered[0].name}
          </span>
        </div>
        <p className="gallery-footnote">
          Click a card for the full story. Swipe to discover the next build.
        </p>
      </div>
      {selected !== null && (
        <ProjectDialog
          project={filtered[selected]}
          index={selected}
          total={filtered.length}
          onClose={() => setSelected(null)}
          onNavigate={(delta) =>
            setSelected(
              (index) => (index + delta + filtered.length) % filtered.length,
            )
          }
        />
      )}
    </section>
  );
}
