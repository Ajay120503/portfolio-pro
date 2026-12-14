import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
const education = [
  [
    "2026 · Current",
    "M.Sc. CA",
    "Fergusson College",
    "CGPA 8.44",
    "First year completed · Studies ongoing",
  ],
  [
    "2022 — 2025",
    "B.Sc. Computer Science",
    "Marathwada Mitramandal College of Commerce (MMCC)",
    "CGPA 8.77",
  ],
  [
    "2020 — 2021",
    "Higher Secondary Education",
    "Pirangut English Medium High School",
    "HSC · 55%",
  ],
  [
    "2018 — 2019",
    "Secondary School Certificate",
    "Appasaheb Dhamale Vidyalay Khechare",
    "SSC · 67.80%",
  ],
];
export default function EducationTimeline() {
  return (
    <section id="education" className="section container education-section">
      <Reveal className="section-label">
        <span>04 / THE FOUNDATION</span>
        <span>MY LEARNING JOURNEY</span>
      </Reveal>
      <div className="education-grid">
        <Reveal>
          <GraduationCap className="accent" size={30} />
          <h2>
            Built on
            <br />
            <span className="serif accent">curiosity.</span>
          </h2>
          <p>
            A foundation in computer science.
            <br />A commitment to keep learning.
          </p>
        </Reveal>
        <div className="foundation-cards">
          {education.map(([year, title, school, result, progress], index) => (
            <Reveal
              key={year}
              className={`foundation-card ${index === 0 ? "foundation-current" : ""}`}
              delay={index * 0.06}
            >
              <div className="foundation-card-top">
                <span className="foundation-number">
                  {String(education.length - index).padStart(2, "0")}
                </span>
                <time>{year}</time>
              </div>
              <div className="foundation-card-body">
                <span className="foundation-level">
                  {
                    [
                      "THE NEXT CHAPTER",
                      "THE CORE",
                      "THE EXPLORATION",
                      "THE BEGINNING",
                    ][index]
                  }
                </span>
                <h3>{title}</h3>
                <p>{school}</p>
                {progress && (
                  <p className="foundation-progress">
                    <span className="status-dot" />
                    {progress}
                  </p>
                )}
              </div>
              <div className="foundation-card-footer">
                <span>{result}</span>
                <GraduationCap size={19} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
