import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { education } from "../../data/portfolio";
import "./Experience.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ROLES = [
  {
    id: "pmex",
    period: "May 2026 to Present",
    role: "Full Stack Developer",
    company: "Practice Management Experts (PMEX)",
    place: "Lahore, Pakistan, on-site",
    current: true,
    bullets: [
      "Develop end-to-end features for healthcare applications, including EHR and practice management systems, using React.js, Node.js and REST APIs.",
      "Convert UI/UX designs into reusable, responsive React components.",
      "Integrate frontend applications with backend REST APIs.",
      "Collaborate with designers and backend developers, using Git for version control.",
    ],
    stack: ["React.js", "Node.js", "REST APIs", "Git"],
  },
  {
    id: "sevenkings",
    period: "Jan 2026 to Apr 2026",
    role: "Frontend Developer Intern",
    company: "7Kings Code",
    place: "Lahore, Pakistan, on-site",
    bullets: [
      "Built 100+ responsive pages in Sitecore Page Builder using React component architecture.",
      "Implemented drag-and-drop dynamic layouts so non-technical editors could publish pages without developer help.",
      "Resolved 25+ UI/UX bugs through Jira in sprint cycles.",
      "Collaborated with senior developers in Agile sprints and sprint reviews.",
    ],
    stack: ["React.js", "Sitecore", "Jira"],
  },
  {
    id: "udevs",
    period: "Jan 2026 to Mar 2026",
    role: "Full Stack Web Developer Intern",
    company: "U Devs, training program",
    place: "Remote",
    bullets: [
      "Led a 6-member team to build a healthcare SaaS platform with Patient, Doctor and Admin dashboards and real-time appointment scheduling.",
      "Built 12+ secure REST APIs with JWT authentication and RBAC, ensuring controlled access by user role.",
      "Applied Git branching strategies and clean code standards across deliverables.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
  },
];

export default function Experience() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".career__progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".career__list",
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: root }
  );

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <section className="career" id="experience" ref={root} aria-labelledby="career-title">
      <h2 id="career-title" className="career__title">
        Career
      </h2>

      <div className="career__list">
        <span className="career__track" aria-hidden="true" />
        <span className="career__progress" aria-hidden="true" />

        {ROLES.map((r, i) => {
          const isOpen = open === i;
          return (
            <div className={`career__item${isOpen ? " is-open" : ""}`} key={r.id}>
              <span className="career__dot" aria-hidden="true" />
              <button
                type="button"
                className="career__head"
                aria-expanded={isOpen}
                aria-controls={`panel-${r.id}`}
                id={`head-${r.id}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="career__period">{r.period}</span>
                <span className="career__role">
                  <strong>{r.role}</strong>
                  <span>
                    {r.company}
                    {r.current && <em className="career__now">Current role</em>}
                  </span>
                </span>
                <span className="career__icon" aria-hidden="true">+</span>
              </button>

              <div
                className="career__panel"
                id={`panel-${r.id}`}
                role="region"
                aria-labelledby={`head-${r.id}`}
                inert={!isOpen}
              >
                <div className="career__panel-inner">
                  <p className="career__place">{r.place}</p>
                  <ul className="career__bullets">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <ul className="career__stack">
                    {r.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="career__edu">
        <h3>Education</h3>
        <ul>
          {education.filter((e) => !/full stack/i.test(e.degree)).map((e) => (
            <li key={e.degree}>
              <span className="career__edu-year">{e.year}</span>
              <span>
                <strong>{e.degree}</strong>
                <span>{e.institution}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}