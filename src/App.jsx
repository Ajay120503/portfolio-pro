import {
  MotionConfig,
  motion as Motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import TargetCursor from "./components/react-bits/TargetCursor";
import CursorGrid from "./components/react-bits/CursorGrid";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import EducationTimeline from "./components/EducationTimeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Motion.div
        className="scroll-progress"
        style={{ scaleX: reduced ? scrollYProgress : progress }}
      />
      <div className="portfolio-background" aria-hidden="true">
        <CursorGrid
          color="#eea16f"
          gridColor="#b6b8a8"
          cellSize={56}
          gridOpacity={0.045}
          fillOpacity={0.055}
          maxOpacity={0.5}
          dpr={1}
          intro={false}
        />
      </div>
      <TargetCursor
        targetSelector="a, button, [role=button], .flex-carousel"
        cursorColor="#eea16f"
        cursorColorOnTarget="#ffbd8e"
        size={26}
        cornerSize={7}
        thickness={1.3}
        dotSize={0}
        spinDuration={8}
        blendMode="normal"
        hideDefaultCursor={false}
        parallaxOn={false}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <EducationTimeline />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
