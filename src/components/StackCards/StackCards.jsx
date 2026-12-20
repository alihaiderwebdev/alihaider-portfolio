import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import healthcareImg from "../../assets/images/healcareProject.webp";
import aluraImg from "../../assets/images/aluraReset.webp";
import "./StackCards.css";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    title: "Healthcare software",
    text: "EHR, practice management and appointment systems, with separate access for patients, doctors and staff.",
    tags: ["React", "Node.js", "MongoDB"],
    photo: { src: "/stack/stack-1.jpg", alt: "Doctor reviewing patient information on a tablet" },
    fallback: { kind: "shot", src: healthcareImg, alt: "Healthcare appointment system dashboards" },
  },
  {
    title: "SaaS and web applications",
    text: "Dashboards, user accounts and role-based permissions, built from the database to the screen.",
    tags: ["React", "Express", "MongoDB"],
    photo: { src: "/stack/stack-2.jpg", alt: "Laptop showing analytics charts on a dashboard" },
    fallback: { kind: "dash" },
  },
  {
    title: "Business websites",
    text: "Fast, responsive sites built from your Figma designs, working on every screen size.",
    tags: ["React", "Tailwind CSS", "Figma"],
    photo: null,
    fallback: { kind: "shot", src: aluraImg, alt: "Alura Reset website built from Figma designs" },
  },
  {
    title: "APIs and security",
    text: "REST APIs with JWT login and role-based access control, so every user only sees their own data.",
    tags: ["Node.js", "Express", "JWT"],
    photo: { src: "/stack/stack-4.jpg", alt: "Photo illustrating secure API development" },
    fallback: { kind: "api" },
  },
  {
    title: "Content managed sites",
    text: "React pages in Sitecore with drag and drop layouts, so editors can publish without waiting for a developer.",
    tags: ["React", "Sitecore"],
    photo: { src: "/stack/stack-5.jpg", alt: "Photo illustrating website content editing" },
    fallback: { kind: "cms" },
  },
];

function Drawn({ f }) {
  if (f.kind === "shot") {
    return (
      <div className="sc__visual sc__visual--shot">
        <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  if (f.kind === "dash") {
    return (
      <div className="sc__visual sc__viz sc__viz--dash" aria-hidden="true">
        <span className="d-side" />
        <span className="d-top" />
        <span className="d-stat" />
        <span className="d-stat" />
        <span className="d-stat" />
        <span className="d-chart">
          <i /><i /><i /><i /><i /><i />
        </span>
      </div>
    );
  }
  if (f.kind === "api") {
    return (
      <div className="sc__visual sc__viz sc__viz--api" aria-hidden="true">
        <code>
          <b>GET</b> /api/patients{"\n"}
          <em>Authorization:</em> Bearer eyJhbGci...{"\n"}
          <em>role:</em> doctor{"\n"}
          <strong>200 OK</strong> own records only
        </code>
      </div>
    );
  }
  return (
    <div className="sc__visual sc__viz sc__viz--cms" aria-hidden="true">
      <span className="c-block">Header</span>
      <span className="c-block c-block--tall">Hero banner</span>
      <span className="c-block c-block--drop">Drop component here</span>
      <span className="c-block">Footer</span>
    </div>
  );
}

function Visual({ photo, fallback }) {
  const [failed, setFailed] = useState(false);
  if (photo && !failed) {
    return (
      <div className="sc__visual">
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      </div>
    );
  }
  return <Drawn f={fallback} />;
}

export default function StackCards() {
  const root = useRef(null);

  useEffect(() => {
    const section = root.current;
    const wrap = section.querySelector(".sc__cards");
    const cards = gsap.utils.toArray(".sc__card", section);
    const n = cards.length;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      section.classList.add("sc--on");

      const geo = () => {
        const cw = cards[0].offsetWidth;
        const step = Math.max(14, Math.min(190, (wrap.clientWidth - cw) / (n - 1)));
        const left = wrap.getBoundingClientRect().left;
        return { step, startX: -(left + cw + 80) };
      };

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + Math.round(window.innerHeight * 0.75 * (n - 1) + window.innerHeight * 0.25),
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        tl.fromTo(card, { x: () => geo().startX }, { x: () => i * geo().step, duration: 1 });
      });
      tl.to({}, { duration: 0.35 });

      return () => section.classList.remove("sc--on");
    });

    const late = setTimeout(() => ScrollTrigger.refresh(), 700);
    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      clearTimeout(late);
      mm.revert();
    };
  }, []);

  return (
    <section className="sc" id="build" ref={root} aria-labelledby="sc-title">
      <h2 id="sc-title" className="sc__title">
        What I build
      </h2>
      <ol className="sc__cards">
        {CARDS.map((c, i) => (
          <li className="sc__card" key={c.title} style={{ zIndex: i + 1 }}>
            <span className="sc__num">{String(i + 1).padStart(2, "0")}</span>
            <Visual photo={c.photo} fallback={c.fallback} />
            <div className="sc__body">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul className="sc__tags">
                {c.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}