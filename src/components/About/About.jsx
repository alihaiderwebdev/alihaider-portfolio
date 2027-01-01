import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { personal } from "../../data/portfolio";
import { handleAnchorScroll } from "../../utils/scroll";
import "./About.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STATEMENT =
  "I'm Ali Haider, a full stack developer in Lahore. I build web applications, SaaS products and business websites with React, Node.js and MongoDB. Most of my work is in healthcare, building EHR and practice management software.";

const CREDITS = [
  ["Now", "Full Stack Developer at Practice Management Experts (PMEX), since May 2026"],
  ["Before", "Frontend Developer Intern at 7Kings Code, January to April 2026"],
  [
    "Built",
    "100+ responsive pages in Sitecore, 12+ REST APIs with JWT authentication and RBAC, and a healthcare platform with Patient, Doctor and Admin dashboards",
  ],
  ["Stack", "React.js, Node.js, Express.js, MongoDB"],
  ["Based in", "Lahore, Pakistan. Open to remote work."],
];

const SERVICES = [
  {
    title: "Healthcare software",
    text: "EHR, practice management and appointment systems with role-based access for patients, doctors and staff.",
  },
  {
    title: "SaaS and web applications",
    text: "Dashboards, authentication and REST APIs, from the database to the interface.",
  },
  {
    title: "Business websites",
    text: "Fast, responsive React sites built from your Figma designs.",
  },
];

export default function About() {
  const root = useRef(null);
  const statement = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      const words = gsap.utils.toArray(".about__word", root.current);
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: {
            trigger: statement.current,
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section className="about" id="about" ref={root} aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">About Ali Haider</h2>

      <p className="about__statement" ref={statement}>
        {STATEMENT.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="about__word">{word}</span>{" "}
          </Fragment>
        ))}
      </p>

      <div className="about__grid">
        <dl className="about__credits">
          {CREDITS.map(([label, value]) => (
            <div className="about__row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="about__services">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="about__actions">
        <a
          className="about__link about__link--solid"
          href="#projects"
          onClick={(e) => handleAnchorScroll(e, "projects")}
        >
          See projects
        </a>
        <a className="about__link" href={`mailto:${personal.email}`}>
          Email me about your project
        </a>
      </div>
    </section>
  );
}