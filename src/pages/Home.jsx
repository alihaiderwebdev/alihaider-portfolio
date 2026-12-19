import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import Certificates from "../components/Certificates/Certificates";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import Cinematic from "../components/Cinematic/Cinematic";
import WhatsAppButton from "../components/WhatsApp/WhatsAppButton";
import Marquee from "../components/Marquee/Marquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <Cinematic />
      <WhatsAppButton />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
