import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../../data/portfolio";
import healthcareImg from "../../assets/images/healcareProject.webp";
import aluraImg from "../../assets/images/aluraReset.webp";
import "./Projects.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const IMAGES = { 1: healthcareImg, 2: aluraImg };

const CONTEXT = {
  1: "Training project at U Devs. I led a team of 6.",
  2: "Live production website, built with a cross-functional team.",
};

const isRepo = (url) => /github\.com\/[^/]+\/[^/]+/.test(url || "");
const noMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (noMotion()) return;
      gsap.utils.toArray(".projects__media", root.current).forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: media, start: "top 85%", once: true },
          }
        );
      });
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: root }
  );

  const onEnter = (e) => {
    if (e.pointerType === "touch" || noMotion()) return;
    gsap.to(e.currentTarget, { "--r": "230px", duration: 0.7, ease: "power3.out" });
  };

  const onMove = (e) => {
    if (e.pointerType === "touch" || noMotion()) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    gsap.to(el.firstElementChild, {
      rotateY: (x / rect.width - 0.5) * 8,
      rotateX: -(y / rect.height - 0.5) * 8,
      transformPerspective: 900,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const onLeave = (e) => {
    if (e.pointerType === "touch" || noMotion()) return;
    gsap.to(e.currentTarget, { "--r": "1400px", duration: 0.9, ease: "power3.out" });
    gsap.to(e.currentTarget.firstElementChild, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  };

  return (
    <section className="projects" id="projects" ref={root} aria-labelledby="projects-title">
      <h2 id="projects-title" className="projects__title">
        Selected work
      </h2>

      <div className="projects__list">
        {projects.map((p, i) => {
          const live = p.live && !p.live.includes("github.com") ? p.live : null;
          const code = isRepo(p.github) ? p.github : null;
          return (
            <article className={`projects__item${i % 2 ? " projects__item--flip" : ""}`} key={p.id}>
              <div className="projects__info">
                <h3>{p.title}</h3>
                <p className="projects__context">{CONTEXT[p.id]}</p>
                <p className="projects__desc">{p.description}</p>
                <ul className="projects__stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {(live || code) && (
                  <div className="projects__links">
                    {live && (
                      <a
                        className="projects__link projects__link--solid"
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit live site
                      </a>
                    )}
                    {code && (
                      <a className="projects__link" href={code} target="_blank" rel="noopener noreferrer">
                        View code
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div
                className="projects__media"
                style={{ "--r": "1400px" }}
                onPointerEnter={onEnter}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
              >
                <div className="projects__tilt">
                  <img
                    src={IMAGES[p.id]}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="projects__shade" aria-hidden="true" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}