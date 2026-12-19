import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiGit,
  SiGithub,
  SiPostman,
  SiJira,
  SiSitecore,
  SiClaude,
  SiGithubcopilot,
  SiGoogle,
} from "react-icons/si";
import {
  FaCss3Alt,
  FaCode,
  FaMobileScreen,
  FaDiagramProject,
  FaShieldHalved,
  FaLayerGroup,
  FaDatabase,
} from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { RiOpenaiFill } from "react-icons/ri";
import "./Skills.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GROUPS = [
  {
    name: "Frontend",
    note: "Interfaces that load fast and work on every screen size.",
    items: [
      { label: "React.js", Icon: SiReact },
      { label: "JavaScript", Icon: SiJavascript },
      { label: "React Hooks", Icon: FaCode },
      { label: "HTML5", Icon: SiHtml5 },
      { label: "CSS3", Icon: FaCss3Alt },
      { label: "Tailwind CSS", Icon: SiTailwindcss },
      { label: "Responsive design", Icon: FaMobileScreen },
      { label: "Figma to code", Icon: SiFigma },
    ],
  },
  {
    name: "Backend",
    note: "APIs, logins and permissions, so each user only sees their own data.",
    items: [
      { label: "Node.js", Icon: SiNodedotjs },
      { label: "Express.js", Icon: SiExpress },
      { label: "REST API design", Icon: FaDiagramProject },
      { label: "JWT authentication", Icon: SiJsonwebtokens },
      { label: "Role-based access", Icon: FaShieldHalved },
      { label: "MVC architecture", Icon: FaLayerGroup },
    ],
  },
  {
    name: "Database",
    note: "Data models for accounts, records and appointments.",
    items: [
      { label: "MongoDB", Icon: SiMongodb },
      { label: "Mongoose", Icon: SiMongoose },
      { label: "Schema design", Icon: FaDatabase },
    ],
  },
  {
    name: "Tools",
    note: "Version control, API testing and sprint tracking with the team.",
    items: [
      { label: "Git", Icon: SiGit },
      { label: "GitHub", Icon: SiGithub },
      { label: "Postman", Icon: SiPostman },
      { label: "Jira", Icon: SiJira },
      { label: "Figma", Icon: SiFigma },
      { label: "VS Code", Icon: VscVscode },
      { label: "Sitecore", Icon: SiSitecore },
    ],
  },
  {
    name: "AI assisted development",
    note: "Used for drafts and debugging. I review every line before it ships.",
    items: [
      { label: "Claude", Icon: SiClaude },
      { label: "GitHub Copilot", Icon: SiGithubcopilot },
      { label: "Google Antigravity", Icon: SiGoogle },
      { label: "Codex", Icon: RiOpenaiFill },
    ],
  },
];

export default function Skills() {
  const root = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.utils.toArray(".skills__rule", root.current).forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: rule, start: "top 88%", once: true },
          }
        );
      });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: root }
  );

  return (
    <section className="skills" id="skills" ref={root} aria-labelledby="skills-title">
      <h2 id="skills-title" className="skills__title">
        What I build with
      </h2>

      <div className="skills__list">
        {GROUPS.map((group) => (
          <div className="skills__row" key={group.name}>
            <span className="skills__rule" aria-hidden="true" />
            <div className="skills__head">
              <h3>{group.name}</h3>
              <p>{group.note}</p>
            </div>
            <ul className="skills__items">
              {group.items.map(({ label, Icon }) => (
                <li key={label}>
                  <Icon className="skills__icon" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}