import { useEffect, useRef, useState } from "react";
import "./Certificates.css";

const CERTS = [
  {
    id: "isttaa",
    src: "/certificates/isttaa-certificate.webp",
    kind: "Training certificate",
    title: "Full Stack Web Development",
    issuer: "Isttaa Education, Arfa Software Technology Park",
    period: "Aug 2025 to Feb 2026",
    result: "Grade A, Excellent",
    ref: "isttaa-531-FSWD111",
    alt: "Isttaa Education certificate: Ali Haider completed Full Stack Web Development with Grade A, Excellent",
  },
  {
    id: "udevs",
    src: "/certificates/udevs-certificate.webp",
    kind: "Internship certificate",
    title: "Full Stack Web Developer Intern",
    issuer: "U Devs",
    period: "Jan 2 to Mar 20, 2026",
    result: null,
    ref: "udevs-2026-mip-0001",
    alt: "U Devs certificate of internship: Ali Haider, Full Stack Web Developer Intern",
  },

  {
    id: "nvidia",
    src: "/certificates/nvidia-certificate.webp",
    kind: "Course certificate",
    title: "AI for All: From Basics to GenAI Practice",
    issuer: "NVIDIA",
    period: "Dec 2026",
    result: null,
    ref: null,
    learned: [
      "The AI workflow: data preparation, model training, optimization and deployment.",
      "How generative AI and large language models work, at a high level.",
      "How foundation models respond to prompts, and how a clear prompt improves the result.",

    ],
    alt: "NVIDIA certificate of completion: Ali Haider, AI for All: From Basics to GenAI Practice",
  },
];

const canTilt = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const tiltMove = (e) => {
  if (!canTilt()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  el.style.setProperty("--rx", `${-(y - 0.5) * 10}deg`);
  el.style.setProperty("--gx", `${x * 100}%`);
  el.style.setProperty("--gy", `${y * 100}%`);
};

const tiltLeave = (e) => {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
};

export default function Certificates() {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const d = dialog.current;
    if (active === null || !d) return;
    if (!d.open) d.showModal();
    window.__lenis?.stop();
  }, [active]);

  useEffect(() => () => window.__lenis?.start(), []);

  const onClose = () => {
    window.__lenis?.start();
    setActive(null);
    opener.current?.focus();
  };

  const cert = active === null ? null : CERTS[active];

  return (
    <section className="certs" id="certificates" aria-labelledby="certs-title">
      <h2 id="certs-title" className="certs__title">
        Certificates
      </h2>
      <p className="certs__lead">
        Training and internship certificates. Click a certificate to view it full size.
      </p>

      <div className="certs__grid">
        {CERTS.map((c, i) => (
          <article className="certs__item" key={c.id}>
            <div className="certs__frame">
              <button
                type="button"
                className="certs__thumb"
                aria-label={`View the ${c.title} certificate larger`}
                onPointerMove={tiltMove}
                onPointerLeave={tiltLeave}
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setActive(i);
                }}
              >
                <img src={c.src} alt={c.alt} width="1600" height="1130" loading="lazy" decoding="async" />
                <span className="certs__hint" aria-hidden="true">
                  Click to enlarge
                </span>
              </button>
            </div>

            <div className="certs__body">
              <p className="certs__kind">{c.kind}</p>
              <h3>{c.title}</h3>
              <p className="certs__issuer">{c.issuer}</p>
              {c.learned && (<ul className="certs__learned">{c.learned.map((l) => (<li key={l}>{l}</li>))}</ul>)}
              <dl className="certs__meta">
                <div>
                  <dt>Period</dt>
                  <dd>{c.period}</dd>
                </div>
                {c.result && (
                  <div>
                    <dt>Result</dt>
                    <dd>{c.result}</dd>
                  </div>
                )}
                {c.ref && (<div><dt>Certificate ID</dt><dd>{c.ref}</dd></div>)}
              </dl>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="certs__dialog"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        aria-label={cert ? `${cert.title} certificate` : "Certificate"}
      >
        {cert && (
          <div className="certs__view">
            <img src={cert.src} alt={cert.alt} />
            <button type="button" className="certs__close" onClick={() => dialog.current.close()}>
              Close
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}