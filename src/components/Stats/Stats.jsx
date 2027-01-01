import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Stats.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STATS = [
  { value: 100, suffix: "+", label: "Pages built in Sitecore" },
  { value: 25, suffix: "+", label: "UI bugs resolved in sprints" },
  { value: 12, suffix: "+", label: "REST APIs with JWT and RBAC" },
  { value: 3, suffix: "", label: "Role dashboards: Patient, Doctor, Admin" },
];

export default function Stats() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray(".stats__num", root.current).forEach((el) => {
        const end = Number(el.dataset.value);
        const suffix = el.dataset.suffix || "";
        const o = { n: 0 };
        el.textContent = "0" + suffix;
        gsap.to(o, {
          n: end,
          duration: 1.6,
          ease: "power2.out",
          snap: { n: 1 },
          onUpdate: () => {
            el.textContent = o.n + suffix;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="stats" ref={root} aria-label="Highlights">
      <ul className="stats__grid">
        {STATS.map((s) => (
          <li className="stats__item" key={s.label} aria-label={s.value + s.suffix + " " + s.label}>
            <span className="stats__num" data-value={s.value} data-suffix={s.suffix}>
              {s.value + s.suffix}
            </span>
            <span className="stats__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}