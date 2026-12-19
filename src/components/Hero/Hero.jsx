import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { personal } from "../../data/portfolio";
import aliphoto from "../../assets/images/aliphoto.webp";
import { handleAnchorScroll } from "../../utils/scroll";
import "./Hero.css";

gsap.registerPlugin(useGSAP);



export default function Hero() {
  const root = useRef(null);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    []
  );

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const q = gsap.utils.selector(root);
      const shutter = q(".hero__shutter")[0];
      const nav = document.querySelector(".nav");
      document.documentElement.style.overflow = "hidden";

      gsap.set(shutter, { display: "grid", "--line": 0 });
      gsap.set(q(".hero__line > span"), { yPercent: 110 });
      gsap.set(q(".hero__fade"), { opacity: 0, y: 24 });
      gsap.set(q(".hero__portrait"), { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(q(".hero__beam"), { opacity: 0 });
      gsap.set(q(".hero__bar"), { yPercent: 100 });
      if (nav) gsap.set(nav, { yPercent: -100, opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(shutter, { display: "none" });
          document.documentElement.style.overflow = "";
        },
      });

      tl.to(shutter, { "--line": 1, duration: 0.55, ease: "power3.inOut" })
        .to(q(".hero__shutter-top"), { yPercent: -100, duration: 1, ease: "expo.inOut" }, ">0.05")
        .to(q(".hero__shutter-bottom"), { yPercent: 100, duration: 1, ease: "expo.inOut" }, "<")
        .to(shutter, { "--line": 0, duration: 0.35, ease: "power2.in" }, "<")
        .to(q(".hero__beam"), { opacity: 1, duration: 1.2 }, "-=0.6")
        .to(q(".hero__line > span"), { yPercent: 0, duration: 1.1 }, "-=0.8")
        .to(q(".hero__portrait"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, "<0.05");
      if (nav) tl.to(nav, { yPercent: 0, opacity: 1, duration: 0.9 }, "<0.1");
      tl.to(q(".hero__bar"), { yPercent: 0, duration: 0.9 }, "<")
        .to(q(".hero__fade"), { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, "-=0.7");
    },
    { scope: root }
  );

  return (
    <section className="hero" id="hero" ref={root} aria-labelledby="hero-title">
      <div className="hero__shutter" aria-hidden="true">
        <div className="hero__shutter-half hero__shutter-top" />
        <div className="hero__shutter-half hero__shutter-bottom" />
        <span className="hero__count">000</span>
      </div>

      <figure className="hero__portrait">
        <img
          src={aliphoto}
          alt="Ali Haider, Full Stack Developer"
          fetchPriority="high"
        />
      </figure>

      <div className="hero__beam" aria-hidden="true" />

      <div className="hero__stage">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line"><span>Ali Haider</span></span>
            <span className="sr-only">
              , Full Stack Developer for web apps, SaaS and healthcare platforms in Lahore
            </span>
          </h1>
          <p className="hero__lead hero__fade">
          I design and build fast, scalable, and accessible web applications with clean architecture and maintainable code. Transforming complex requirements into seamless user experiences.
          </p>
          <div className="hero__actions hero__fade">
            <a
              className="hero__btn hero__btn--solid"
              href="#projects"
              onClick={(e) => handleAnchorScroll(e, "projects")}
            >
              See projects
            </a>
            <a className="hero__btn" href={`mailto:${personal.email}`}>
              Email me
            </a>
            <a className="hero__btn" href="/Ali-Haider_Resume.pdf" download="Ali-Haider_Resume.pdf">Download resume</a>
          </div>
        </div>
      </div>

      <div className="hero__bar">
        <span>Open to remote work</span>
        <a href="#about" onClick={(e) => handleAnchorScroll(e, "about")}>
          Scroll down
        </a>
      </div>
    </section>
  );
}