import { lazy, Suspense } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Marquee from "../components/Marquee/Marquee";
import WhatsAppButton from "../components/WhatsApp/WhatsAppButton";

const About = lazy(() => import("../components/About/About"));
const Skills = lazy(() => import("../components/Skills/Skills"));
const Projects = lazy(() => import("../components/Projects/Projects"));
const Experience = lazy(() => import("../components/Experience/Experience"));
const Certificates = lazy(() => import("../components/Certificates/Certificates"));
const Contact = lazy(() => import("../components/Contact/Contact"));
const Cinematic = lazy(() => import("../components/Cinematic/Cinematic"));
const Stats = lazy(() => import("../components/Stats/Stats"));
const StackCards = lazy(() => import("../components/StackCards/StackCards"));
const Alive = lazy(() => import("../components/Alive/Alive"));
const Footer = lazy(() => import("../components/Footer/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <WhatsAppButton />
      <main>
        <Hero />
        <Marquee />
        <Suspense fallback={null}>
          <About />
          <Stats />
          <StackCards />
          <Skills />
          <Projects />
          <Experience />
          <Certificates />
          <Contact />
          <Cinematic />
          <Alive />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}