import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import healthcareImg from "../../assets/images/healcareProject.webp";
import "./StackCards.css";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    title: "Healthcare software",
    text: "EHR, practice management and appointment systems, with separate access for patients, doctors and staff.",
    tags: ["React", "Node.js", "MongoDB"],
    photo: { src: "/stack/stack-1.webp", alt: "Doctor reviewing patient information on a tablet" },
    fallback: { kind: "shot", src: healthcareImg, alt: "Healthcare appointment system dashboards" },
  },
  {
    title: "SaaS and web applications",
    text: "Dashboards, user accounts and role-based permissions, built from the database to the screen.",
    tags: ["React", "Express", "MongoDB"],
    photo: { src: "/stack/stack-2.webp", alt: "Laptop showing analytics charts on a dashboard" },
    fallback: { kind: "dash" },
  },
  {
    title: "Business websites",
    text: "Fast, responsive sites built from your Figma designs, working on every screen size.",
    tags: ["React", "Tailwind CSS", "Figma"],
    photo: { src: "/stack/stack-3.webp", alt: "Photo illustrating business websites" },
    fallback: { kind: "site" },
  },
  {
    title: "Multi-tenant platforms",
    text: "One application serving many clinics or businesses, with each one's users, roles and data kept separate.",
    tags: ["Node.js", "MongoDB", "RBAC"],
    photo: { src: "/stack/stack-4.webp", alt: "Photo illustrating multi-tenant platforms" },
    fallback: { kind: "tenant" },
  },
  {
    title: "Landing pages and marketing sites",
    text: "Fast, SEO-ready pages that explain one offer clearly and turn visitors into enquiries.",
    tags: ["React", "SEO", "Tailwind CSS"],
    photo: { src: "/stack/stack-5.webp", alt: "Laptop showing a colourful design in low light" },
    fallback: { kind: "landing" },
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
  if (f.kind === "site") {
    return (
      <div className="sc__visual sc__viz sc__viz--site" role="img" aria-label="Illustration of a business website in a browser window, with a phone version in front">
        <div className="w-browser">
          <div className="w-bar">
            <i /><i /><i />
            <span>yourbusiness.com</span>
          </div>
          <div className="w-page">
            <div className="w-nav">
              <b />
              <span><i /><i /><i /></span>
              <em>Contact</em>
            </div>
            <div className="w-hero">
              <div className="w-copy">
                <i /><i /><u />
                <strong>Book now</strong>
              </div>
              <div className="w-pic" />
            </div>
            <div className="w-cards"><i /><i /><i /></div>
          </div>
        </div>
        <div className="w-phone">
          <b /><i /><i /><strong />
        </div>
      </div>
    );
  }
  if (f.kind === "tenant") {
    return (
      <div className="sc__visual sc__viz sc__viz--tenant" role="img" aria-label="Diagram: three clinics share one application, and each has its own separate section of the database">
        <div className="m-row">
          {["Clinic A", "Clinic B", "Clinic C"].map((n, i) => (
            <div className={"m-tenant m-t" + i} key={n}>
              <b>{n}</b>
              <span className="m-users"><i /><i /><i /></span>
            </div>
          ))}
        </div>
        <div className="m-arrows"><i /><i /><i /></div>
        <div className="m-app">One application: React and Node.js</div>
        <div className="m-arrows"><i /><i /><i /></div>
        <div className="m-db">
          <span className="m-p0">A</span>
          <span className="m-p1">B</span>
          <span className="m-p2">C</span>
        </div>
        <p className="m-note">Every record carries a tenant ID, so each clinic only sees its own data.</p>
      </div>
    );
  }
  return (
    <div className="sc__visual sc__viz sc__viz--landing" aria-hidden="true">
      <span className="l-nav" />
      <span className="l-hero">
        <i /><i />
        <b>Get started</b>
      </span>
      <span className="l-feats">
        <i /><i /><i />
      </span>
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