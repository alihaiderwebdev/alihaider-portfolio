import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import { FaHeartPulse, FaCloud, FaGlobe } from "react-icons/fa6";
import "./Marquee.css";

const ITEMS = [
  { label: "React.js", Icon: SiReact },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "Express.js", Icon: SiExpress },
  { label: "MongoDB", Icon: SiMongodb },
  { label: "Healthcare software", Icon: FaHeartPulse },
  { label: "SaaS products", Icon: FaCloud },
  { label: "Business websites", Icon: FaGlobe },
];

export default function Marquee() {
  const track = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = track.current;
    let pos = 0;
    let dir = -1;
    const tick = () => {
      const half = el.scrollWidth / 2;
      const v = window.__lenis ? window.__lenis.velocity : 0;
      if (Math.abs(v) > 0.05) dir = v > 0 ? -1 : 1;
      pos += dir * (0.7 + Math.min(Math.abs(v), 40) * 0.4);
      if (pos <= -half) pos += half;
      else if (pos > 0) pos -= half;
      el.style.transform = "translate3d(" + pos + "px,0,0)";
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <div className="mq" aria-hidden="true">
      <div className="mq__track" ref={track}>
        {[0, 1].map((g) => (
          <div className="mq__group" key={g}>
            {ITEMS.map(({ label, Icon }, i) => (
              <span className={"mq__item" + (i % 2 ? " is-outline" : "")} key={label}>
                <Icon className="mq__icon" />
                {label}
                <i className="mq__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}