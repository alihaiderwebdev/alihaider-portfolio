const DEFAULT_SCROLL_OFFSET = 80;

const LABELS = {
  hero: "Home",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experience: "Career",
  certificates: "Certificates",
  contact: "Contact",
};

const getScrollOffset = () => {
  if (typeof window === "undefined") return DEFAULT_SCROLL_OFFSET;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--scroll-offset")
    .trim();
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? DEFAULT_SCROLL_OFFSET : parsed;
};

const normalizeId = (idOrHash) => {
  if (!idOrHash) return "";
  return idOrHash.startsWith("#") ? idOrHash.slice(1) : idOrHash;
};

const jump = (target, offset, immediate, duration) => {
  if (window.__lenis) {
    window.__lenis.scrollTo(target, {
      offset: -offset,
      immediate,
      force: true,
      duration: duration ?? 1.2,
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
};

export const scrollToId = (idOrHash, options = {}) => {
  if (typeof window === "undefined") return;

  const id = normalizeId(idOrHash);
  const target = document.getElementById(id);
  if (!target) return;

  const offset = options.offset ?? getScrollOffset();
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  const far = Math.abs(top - window.scrollY) > window.innerHeight * 1.2;

  if (window.__curtain && far && !options.instant) {
    const label = LABELS[id] || id.charAt(0).toUpperCase() + id.slice(1);
    window.__curtain(label, () => jump(target, offset, true));
  } else {
    jump(target, offset, false, options.duration);
  }
};

export const handleAnchorScroll = (event, idOrHash, options) => {
  event?.preventDefault();
  scrollToId(idOrHash, options);
};