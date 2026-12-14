import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import FlexCarousel from "./react-bits/FlexCarousel";
import ProjectDialog from "./ProjectDialog";
import Reveal from "./Reveal";
const filters = [
  "All projects",
  ...new Set(projects.map((project) => project.category)),
];
export default function Projects() {
  const [filter, setFilter] = useState("All projects");
  const [featured, setFeatured] = useState(0);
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
            cardHeight={width < 600 ? Math.min(0.68, (width + 32) / 650) : 0.58}
            verticalPosition={width < 600 ? 0.44 : 0.5}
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
