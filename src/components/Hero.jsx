import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin } from "lucide-react";
import TechText from "./react-bits/TechText";
import CurvedLoop from "./react-bits/CurvedLoop";
import Reveal from "./Reveal";
import portrait from "../assets/ajay.webp";
import resume from "../Documents/RESUME.pdf";
export default function Hero() {
  return (
    <section id="home" className="hero container">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow">
              <span className="status-dot" /> FULL-STACK DEVELOPER
            </div>
          </Reveal>
          <h1 className="hero-tech-heading">
            <span className="sr-only">
              Thoughtful code. Meaningful experiences.
            </span>
            {["Thoughtful code.", "Meaningful", "experiences."].map(
              (line, index) => (
                <span
                  key={line}
                  className={`hero-tech-line ${index === 2 ? "accent" : ""}`}
                  aria-hidden="true"
                >
                  <TechText
                    text={line}
                    fontFamily="Michroma"
                    fontSize={67}
                    fontWeight={400}
                    letterSpacing={0.025}
                    align="left"
                    accentColor="#eea16f"
                    reveal="letter"
                    sweep={false}
                    labels={false}
                    specks={6}
                    draggable={false}
                    clickKick={false}
                  />
                </span>
              ),
            )}
          </h1>
          <Reveal delay={0.15}>
            <p className="hero-intro">
              Hi, I’m <strong>Ajay Kandhare.</strong> I turn complex ideas into
              <br className="desktop-break" /> intuitive, secure, and
              beautifully crafted web applications.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a
                className="button secondary"
                href={resume}
                download="Ajay-Kandhare-Resume.pdf"
              >
                Download résumé <ArrowDown size={17} />
              </a>
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              <a
                href="https://github.com/Ajay120503"
                target="_blank"
                rel="noreferrer"
                aria-label="Ajay on GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://in.linkedin.com/in/ajay-k-178008239"
                target="_blank"
                rel="noreferrer"
                aria-label="Ajay on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <span className="social-divider" />
              <span>LET’S BUILD SOMETHING GOOD.</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-art hero-profile" delay={0.2}>
          <div className="profile-frame">
            <div className="profile-topline">
              <span>THE DEVELOPER</span>
              <Code2 size={18} />
            </div>
            <span className="profile-monogram" aria-hidden="true">
              ak.
            </span>
            <div className="profile-image-wrap">
              <img
                className="profile-portrait"
                src={portrait}
                alt="Illustrated portrait of Ajay Kandhare"
                width="462"
                height="540"
                fetchPriority="high"
              />
            </div>
            <div className="profile-caption">
              <div>
                <span className="profile-caption-label">
                  A MIND THAT BUILDS
                </span>
                <strong>
                  Ajay Kandhare<span className="accent">.</span>
                </strong>
              </div>
              <ArrowUpRight size={24} />
            </div>
          </div>
          <div className="profile-stack">
            <span className="status-dot" />
            <span>React · Node.js · PostgreSQL</span>
          </div>
          <span className="profile-side-note">
            THOUGHTFUL BY NATURE. DEVELOPER BY CRAFT.
          </span>
        </Reveal>
      </div>
      <Reveal className="hero-bottom">
        <a href="#about">
          <span className="scroll-icon">
            <ArrowDown size={15} />
          </span>{" "}
          SCROLL TO EXPLORE
        </a>
        <span>GOOD DESIGN. CLEAN CODE. REAL IMPACT.</span>
        <span className="tiny-star">✳</span>
      </Reveal>
      <div
        className="craft-loop"
        aria-label="The tools behind the craft: React, Node.js, PostgreSQL, JavaScript, Tailwind CSS"
      >
        <CurvedLoop
          marqueeText="THE TOOLS BEHIND THE CRAFT ✳ REACT ✳ NODE.JS ✳ POSTGRESQL ✳ JAVASCRIPT ✳ TAILWIND CSS ✳"
          speed={0.8}
          curveAmount={110}
          fontSize={46}
          fontWeight={500}
          pauseOnHover
          edgeFade={0.08}
        />
      </div>
    </section>
  );
}
