import { scrollToId } from "../../utils/scroll";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a
          className="footer__logo"
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("hero");
          }}
        >
          Ali Haider
        </a>
        <p className="footer__text">
          Designed and built by Ali Haider, Lahore, Pakistan. {new Date().getFullYear()}
        </p>
        <p className="footer__stack">React.js, Node.js, MongoDB</p>
      </div>
    </footer>
  );
}