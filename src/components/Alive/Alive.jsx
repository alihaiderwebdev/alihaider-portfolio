import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowUp } from "react-icons/fa6";
import { scrollToId } from "../../utils/scroll";
import "./Alive.css";

gsap.registerPlugin(ScrollTrigger);

const SPOT = ".skills__items li, .about__services li, .stats__item";
const WORDS = [
  [".skills", "Skills"],
  [".projects", "Projects"],
  [".career", "Career"],
  [".certs", "Certificates"],
];
const REVEALS = [
  [".about__row, .about__services li", { x: -40, y: 0 }],
  [".contact__intro > *", { x: 0, y: 36 }],
  [".contact__form > *", { x: 0, y: 36 }],
];

export default function Alive() {
  const tagRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups = [];

    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // Spotlight and cursor tag (mouse only)
    if (fine) {
      const tag = tagRef.current;
      const xTo = gsap.quickTo(tag, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(tag, "y", { duration: 0.4, ease: "power3.out" });
      let current = "";

      const move = (e) => {
        xTo(e.clientX + 22);
        yTo(e.clientY + 22);

        const t = e.target.closest?.(".projects__media, .certs__thumb");
        const label = t ? (t.classList.contains("projects__media") ? "Explore" : "Open") : "";
        if (label !== current) {
          current = label;
          tag.textContent = label;
          tag.classList.toggle("is-on", !!label);
        }

        const s = e.target.closest?.(SPOT);
        if (s) {
          const r = s.getBoundingClientRect();
          s.style.setProperty("--sx", e.clientX - r.left + "px");
          s.style.setProperty("--sy", e.clientY - r.top + "px");
        }
      };
      const out = (e) => {
        if (!e.relatedTarget) {
          tag.classList.remove("is-on");
          current = "";
        }
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerout", out);
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", out);
      });
    }

    if (!reduce) {
      const ctx = gsap.context(() => {
        // Staggered entrances
        REVEALS.forEach(([sel, from]) => {
          const els = gsap.utils.toArray(sel);
          if (!els.length) return;
          gsap.set(els, { opacity: 0, ...from });
          ScrollTrigger.batch(els, {
            start: "top 88%",
            once: true,
            onEnter: (b) =>
              gsap.to(b, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09 }),
          });
        });

        // Giant section words drifting behind the content
        WORDS.forEach(([sel, text]) => {
          const sec = document.querySelector(sel);
          if (!sec) return;
          const w = document.createElement("div");
          w.className = "alive__word";
          w.setAttribute("aria-hidden", "true");
          w.textContent = text;
          sec.append(w);
          cleanups.push(() => w.remove());
          gsap.fromTo(
            w,
            { xPercent: 12 },
            {
              xPercent: -22,
              ease: "none",
              scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      });
      cleanups.push(() => ctx.revert());
    }

    const late = setTimeout(() => ScrollTrigger.refresh(), 900);
    cleanups.push(() => clearTimeout(late));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="alive__tag" ref={tagRef} aria-hidden="true" />
      <button
        type="button"
        className={"alive__top" + (showTop ? " is-on" : "")}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => scrollToId("hero")}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
    </>
  );
}