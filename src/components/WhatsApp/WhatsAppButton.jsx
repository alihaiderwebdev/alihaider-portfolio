import { FaWhatsapp } from "react-icons/fa6";
import "./WhatsAppButton.css";

export const WHATSAPP_URL =
  "https://wa.me/923048258141?text=" +
  encodeURIComponent("Hi Ali, I saw your portfolio and I would like to talk about a project.");

export default function WhatsAppButton() {
  return (
    <a
      className="wa"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ali on WhatsApp"
    >
      <FaWhatsapp className="wa__icon" aria-hidden="true" />
      <span className="wa__label">WhatsApp</span>
    </a>
  );
}