import { lazy, Suspense } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import TechText from "./react-bits/TechText";
import CurvedLoop from "./react-bits/CurvedLoop";
import Reveal from "./Reveal";
import resume from "../Documents/RESUME.pdf";
const Lanyard = lazy(() => import("./react-bits/Lanyard"));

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
                    fontFamily="Syne"
                    fontSize={67}
                    fontWeight={600}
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
        <Reveal className="hero-art hero-lanyard" delay={0.2}>
          <div className="lanyard-topline">
            <span>THE DEVELOPER / 01</span>
            <span className="status-dot" />
          </div>
          <div className="lanyard-stage">
            <Suspense
              fallback={
                <img
                  className="lanyard-loading"
                  src="/lanyard/badge-front.webp"
                  alt="Ajay Kandhare’s developer badge"
                />
              }
            >
              <Lanyard
                frontImage="/lanyard/badge-front.webp"
                backImage="/lanyard/badge-back.webp"
                strapImage="/lanyard/strap.svg"
                size={0.79}
                fullScreen
                widthFill={0.84}
                strapLength={0.12}
                strapWidth={0.55}
                cardColor="#252e20"
                finish="matte"
                cornerRadius={0.15}
                damping={0.7}
                elasticity={0.35}
                breeze={0.08}
                ariaLabel="Ajay Kandhare’s draggable developer lanyard badge. Portrait on the front, developer details on the back."
              />
            </Suspense>
          </div>
          <div className="lanyard-caption">
            <span>AJAY KANDHARE</span>
            <span className="lanyard-interaction-hint">
              Drag to swing · Tap to flip
            </span>
            <span className="lanyard-static-hint">FULL-STACK DEVELOPER</span>
          </div>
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
