import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToId } from "../../utils/scroll";
import "./Cinematic.css";

gsap.registerPlugin(ScrollTrigger);

const TITLES =
  ".skills__title, .projects__title, .career__title, .certs__title, .contact__title, .career__edu h3";
const MAGNETIC =
  ".hero__btn, .about__link, .projects__link, .contact__send, .contact__copy";
const HOT = "a, button, input, textarea, .projects__media";
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&";
const SECTIONS = [
  ["hero", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Career"],
  ["certificates", "Certificates"],
  ["contact", "Contact"],
];

const scramble = (el) => {
  const original = el.textContent;
  el.setAttribute("aria-label", original);
  const state = { p: 0 };
  gsap.to(state, {
    p: 1,
    duration: 1.2,
    ease: "none",
    onUpdate: () => {
      const n = Math.floor(state.p * original.length);
      let out = "";
      for (let i = 0; i < original.length; i++) {
        const ch = original[i];
        out += i < n || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = original;
    },
  });
};

export default function Cinematic() {
  const curtainRef = useRef(null);
  const labelRef = useRef(null);
  const ringRef = useRef(null);
  const barRef = useRef(null);
  const hudRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups = [];

    // Keep ScrollTrigger in step with Lenis smooth scrolling.
    const sync = setInterval(() => {
      if (window.__lenis) {
        window.__lenis.on("scroll", ScrollTrigger.update);
        clearInterval(sync);
      }
    }, 50);
    cleanups.push(() => clearInterval(sync));

    const ctx = gsap.context(() => {
      // Scroll progress line
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // Titles: wipe in and decode
      gsap.utils.toArray(TITLES).forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)", yPercent: 35 },
          {
            clipPath: "inset(-10% -5% -20% -5%)",
            yPercent: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              onEnter: () => scramble(el),
            },
          }
        );
      });

      // Hero: photo zooms and drifts, name slides away
      if (document.querySelector(".hero")) {
        gsap
          .timeline({
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
          })
          .to(".hero__portrait img", { yPercent: 12, scale: 1.3, ease: "none" }, 0)
          .to(".hero__copy", { xPercent: -6, y: -90, opacity: 0, ease: "none" }, 0);
      }

      // Cards flip up
      const cards = ".projects__item, .certs__item";
      gsap.set(cards, { opacity: 0, y: 70, rotateX: 14, transformPerspective: 900, transformOrigin: "50% 100%" });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (b) =>
          gsap.to(b, { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, overwrite: "auto" }),
      });

      // Rows rise
      const rows = ".skills__row, .career__item, .career__edu li";
      gsap.set(rows, { opacity: 0, y: 40 });
      ScrollTrigger.batch(rows, {
        start: "top 90%",
        once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }),
      });

      // Skill tiles pop in
      gsap.utils.toArray(".skills__row").forEach((row) => {
        gsap.fromTo(
          row.querySelectorAll(".skills__items li"),
          { opacity: 0, scale: 0.7 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
            stagger: 0.04,
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          }
        );
      });

      // Project images drift inside their frames
      gsap.utils.toArray(".projects__tilt img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.15 },
          {
            yPercent: 7,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".projects__media"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // HUD: highlight the current level
      const hud = hudRef.current;
      const setOn = (id) =>
        hud.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", b.dataset.hud === id));
      SECTIONS.forEach(([id]) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setOn(id),
        });
      });
      setOn("hero");

      // Chapter curtain used by scrollToId
      let busy = false;
      window.__curtain = (label, onCovered) => {
        if (busy) {
          onCovered();
          return;
        }
        busy = true;
        const curtain = curtainRef.current;
        const strips = curtain.querySelectorAll(".cin__panel");
        const labelEl = labelRef.current;
        labelEl.textContent = label;
        window.__lenis?.stop();

        gsap.set(curtain, { display: "block" });
        gsap.set(strips, { scaleY: 0, transformOrigin: "50% 100%" });
        gsap.set(labelEl, { opacity: 0, y: 20 });

        gsap
          .timeline({
            onComplete: () => {
              gsap.set(curtain, { display: "none" });
              window.__lenis?.start();
              busy = false;
            },
          })
          .to(strips, { scaleY: 1, duration: 0.55, ease: "expo.inOut", stagger: 0.06 })
          .to(labelEl, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, "-=0.25")
          .add(onCovered)
          .to(labelEl, { opacity: 0, y: -20, duration: 0.3, ease: "power2.in" }, "+=0.25")
          .set(strips, { transformOrigin: "50% 0%" })
          .to(strips, { scaleY: 0, duration: 0.6, ease: "expo.inOut", stagger: 0.06 });
      };
    });

    cleanups.push(() => {
      ctx.revert();
      delete window.__curtain;
      window.__lenis?.start();
    });

    // Cursor ring, magnetic buttons and hero depth (mouse only)
    if (fine) {
      const ring = ringRef.current;
      const xTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
      const img = document.querySelector(".hero__portrait img");
      const title = document.querySelector(".hero__title");
      const imgX = img ? gsap.quickTo(img, "x", { duration: 0.9, ease: "power3.out" }) : null;
      const imgY = img ? gsap.quickTo(img, "y", { duration: 0.9, ease: "power3.out" }) : null;
      const titleX = title ? gsap.quickTo(title, "x", { duration: 0.9, ease: "power3.out" }) : null;
      let shown = false;
      let magnet = null;

      const release = (el) =>
        gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: "auto" });

      const move = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        if (!shown) {
          shown = true;
          ring.style.opacity = "1";
        }
        ring.classList.toggle("is-hot", !!e.target.closest?.(HOT));

        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        if (imgX) {
          imgX(-nx * 28);
          imgY(-ny * 18);
        }
        if (titleX) titleX(nx * 14);

        const m = e.target.closest?.(MAGNETIC) || null;
        if (m !== magnet) {
          if (magnet) release(magnet);
          magnet = m;
        }
        if (m) {
          const r = m.getBoundingClientRect();
          gsap.to(m, {
            x: (e.clientX - (r.left + r.width / 2)) * 0.25,
            y: (e.clientY - (r.top + r.height / 2)) * 0.3,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      };

      const out = (e) => {
        if (e.relatedTarget) return;
        ring.style.opacity = "0";
        shown = false;
        if (magnet) {
          release(magnet);
          magnet = null;
        }
      };

      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerout", out);
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", out);
      });
    }

    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    const late = setTimeout(() => ScrollTrigger.refresh(), 800);
    cleanups.push(() => clearTimeout(late));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="cin__progress" ref={barRef} aria-hidden="true" />
      <div className="cin__curtain" ref={curtainRef} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span className="cin__panel" key={i} />
        ))}
        <span className="cin__label" ref={labelRef} />
      </div>
      <nav className="cin__hud" ref={hudRef} aria-label="Page sections">
        {SECTIONS.map(([id, label], i) => (
          <button key={id} type="button" data-hud={id} aria-label={`Go to ${label}`} onClick={() => scrollToId(id)}>
            <span className="cin__hud-label">{label}</span>
            <span className="cin__hud-num">{"0" + (i + 1)}</span>
          </button>
        ))}
      </nav>
      <div className="cin__ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}