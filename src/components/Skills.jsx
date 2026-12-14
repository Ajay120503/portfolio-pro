import { Braces, Database, PanelsTopLeft, Wrench } from "lucide-react";
import CircularCarousel from "./react-bits/CircularCarousel";
import Reveal from "./Reveal";
import SpotlightCard from "./react-bits/SpotlightCard";
const groups = [
  [
    PanelsTopLeft,
    "01",
    "Frontend",
    "Interfaces that feel effortless.",
    [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML & CSS",
      "Tailwind CSS",
      "React Native",
    ],
  ],
  [
    Braces,
    "02",
    "Backend",
    "Solid foundations. Reliable systems.",
    ["Node.js", "Express.js", "REST APIs", "GraphQL", "Socket.io", "JWT"],
  ],
  [
    Database,
    "03",
    "Data & security",
    "Organized data. Protected by design.",
    ["PostgreSQL", "MongoDB", "MySQL", "Authentication", "Authorization"],
  ],
  [
    Wrench,
    "04",
    "Tools & workflow",
    "From the first commit to deployment.",
    ["Git & GitHub", "Vite", "Vercel", "Netlify", "Docker", "AWS"],
  ],
];
const toolkit = [
  ["react", "React", "Component-driven interfaces"],
  ["nextjs", "Next.js", "Full-stack React applications"],
  ["javascript", "JavaScript", "The language of the web"],
  ["typescript", "TypeScript", "Confidence through types"],
  ["nodejs", "Node.js", "Reliable server-side systems"],
  ["postgresql", "PostgreSQL", "Structured, dependable data"],
  ["mongodb", "MongoDB", "Flexible document storage"],
  ["tailwindcss", "Tailwind CSS", "Thoughtful, responsive styling"],
  ["docker", "Docker", "Consistent environments"],
  ["git", "Git", "A better way to collaborate"],
].map(([slug, title, subtitle]) => ({
  src: `/toolkit/${slug}-card.svg`,
  title,
  subtitle,
  alt: `${title} logo`,
}));
export default function Skills() {
  return (
    <section id="skills" className="section container">
      <Reveal className="section-label">
        <span>03 / MY TOOLKIT</span>
        <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
      </Reveal>
      <Reveal className="section-heading">
        <h2>
          The right tools.
          <br />
          The <span className="serif accent">right mindset.</span>
        </h2>
        <p>
          A versatile stack to take an idea
          <br />
          from a blank canvas to a working product.
        </p>
      </Reveal>
      <div className="toolkit-stage">
        <CircularCarousel
          items={toolkit}
          preset="cylinder"
          cardWidth={200}
          minScale={0.78}
          aspectRatio={0.8333}
          gap={30}
          speed={7}
          tilt={-7}
          fadeColor="#111210"
          captions
          innerShade={0.85}
        />
      </div>
      <div className="carousel-instructions">
        <span>A STACK THAT COMES FULL CIRCLE</span>
        <span>Drag to rotate · Focus & use ← → keys</span>
      </div>
      <div className="skills-grid">
        {groups.map(([Icon, number, title, subtitle, tags], i) => (
          <Reveal key={title} delay={i * 0.06}>
            <SpotlightCard
              className="skill-card"
              spotlightColor="rgba(240,139,82,0.1)"
            >
              <div className="skill-top">
                <Icon size={25} />
                <span>{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{subtitle}</p>
              <div className="skill-tags">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
