import { useEffect, useState } from "react";
import { personal } from "../../data/portfolio";
import { FaWhatsapp } from "react-icons/fa6";
import { WHATSAPP_URL } from "../WhatsApp/WhatsAppButton";
import "./Contact.css";

const TYPES = [
  "Healthcare software",
  "SaaS or web app",
  "Business website",
  "Something else",
];

const lahoreTime = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Karachi",
  }).format(new Date());

export default function Contact() {
  const [type, setType] = useState("");
  const [note, setNote] = useState("");
  const [time, setTime] = useState(lahoreTime);

  useEffect(() => {
    const id = setInterval(() => setTime(lahoreTime()), 30000);
    return () => clearInterval(id);
  }, []);

  const flash = (text) => {
    setNote(text);
    setTimeout(() => setNote(""), 4000);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      flash("Email address copied.");
    } catch {
      flash("Copy did not work. Select the address and copy it manually.");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Project enquiry${type ? `: ${type}` : ""}`;
    const body =
      `Hi Ali,\n\n${f.get("message")}\n\n` +
      `Name: ${f.get("name")}\n` +
      `Email: ${f.get("email")}\n` +
      `Project type: ${type || "Not specified"}`;
    window.location.href =
      `mailto:${personal.email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    flash("Your email app should open now. If it does not, copy my address and write to me directly.");
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <h2 id="contact-title" className="contact__title">
          Let's work together
        </h2>
        <p className="contact__lead">
          Tell me what you need built. Healthcare software is my main focus, and I
          also build SaaS products, web applications and business websites.
        </p>

        <a className="contact__email" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
        <div className="contact__tools">
          <button type="button" className="contact__copy" onClick={copyEmail}>
            Copy email
          </button>
          <a className="contact__wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
          <a className="contact__call" href="tel:+923048258141" aria-label="Call Ali Haider">Call</a>
          
          <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={personal.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>

        <p className="contact__meta">
          Based in Lahore, Pakistan. Local time {time}. Open to remote work,
          freelance projects and full-time roles.
        </p>
        <p className="contact__note" role="status" aria-live="polite">
          {note}
        </p>
      </div>

      <form className="contact__form" onSubmit={submit}>
        <fieldset className="contact__types">
          <legend>What do you need?</legend>
          <div>
            {TYPES.map((t) => (
              <button
                type="button"
                key={t}
                aria-pressed={type === t}
                className={type === t ? "is-on" : ""}
                onClick={() => setType(type === t ? "" : t)}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          Your email
          <input name="email" type="email" autoComplete="email" required maxLength={120} />
        </label>
        <label>
          Tell me about the project
          <textarea name="message" rows={1} required maxLength={1200} />
        </label>

        <button type="submit" className="contact__send">
          Write the email
        </button>
      </form>
    </section>
  );
}