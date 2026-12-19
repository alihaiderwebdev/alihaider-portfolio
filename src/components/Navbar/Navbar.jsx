import { useCallback, useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaBars, FaXmark } from "react-icons/fa6";
import { personal } from "../../data/portfolio";
import { scrollToId } from "../../utils/scroll";
import "./Navbar.css";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Career" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const github = personal?.links?.github;
  const linkedin = personal?.links?.linkedin;

  const go = useCallback((e, id) => {
    e.preventDefault();
    setOpen(false);
    setActiveId(id);
    scrollToId(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy. Sections load a moment after the hero, so retry until they exist.
  useEffect(() => {
    let observer;
    let tries = 0;
    const attach = () => {
      const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
      if (els.length < NAV_LINKS.length) return false;
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((en) => en.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]) setActiveId(visible[0].target.id);
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
      );
      els.forEach((el) => observer.observe(el));
      return true;
    };
    const timer = setInterval(() => {
      tries += 1;
      if (attach() || tries > 40) clearInterval(timer);
    }, 250);
    return () => {
      clearInterval(timer);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a href="#hero" className="nav__skip" onClick={(e) => go(e, "hero")}>
        Skip to content
      </a>

      <header className={"nav" + (scrolled ? " is-scrolled" : "")}>
        <nav className="nav__bar" aria-label="Primary navigation">
          <a href="#hero" className="nav__brand" onClick={(e) => go(e, "hero")} aria-label="Ali Haider, go to top">
            <span className="nav__mark">AH</span>
            <span className="nav__name">
              Ali Haider
              <small>Full Stack Developer</small>
            </span>
          </a>

          <ul className="nav__links">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={"#" + l.id}
                  className={"nav__link" + (activeId === l.id ? " is-active" : "")}
                  aria-current={activeId === l.id ? "page" : undefined}
                  onClick={(e) => go(e, l.id)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            {github && (
              <a className="nav__icon" href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <FaGithub aria-hidden="true" />
              </a>
            )}
            {linkedin && (
              <a className="nav__icon" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <FaLinkedinIn aria-hidden="true" />
              </a>
            )}
            <a className="nav__cta" href="#contact" onClick={(e) => go(e, "contact")}>
              Hire me
            </a>
          </div>

          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <div className={"nav__backdrop" + (open ? " is-open" : "")} onClick={() => setOpen(false)} aria-hidden="true" />

      <aside id="mobile-nav" className={"nav__drawer" + (open ? " is-open" : "")} aria-label="Mobile navigation" inert={!open}>
        <button type="button" className="nav__drawer-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          <FaXmark aria-hidden="true" />
        </button>

        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={"#" + l.id}
                className={activeId === l.id ? "is-active" : ""}
                aria-current={activeId === l.id ? "page" : undefined}
                onClick={(e) => go(e, l.id)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="nav__cta nav__cta--block" href="#contact" onClick={(e) => go(e, "contact")}>
          Hire me
        </a>

        <div className="nav__drawer-social">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
          )}
        </div>

        {personal?.email && (
          <a className="nav__drawer-email" href={"mailto:" + personal.email}>
            {personal.email}
          </a>
        )}
      </aside>
    </>
  );
}