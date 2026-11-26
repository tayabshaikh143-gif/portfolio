import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Objective from "./components/Objective";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CaseStudy from "./components/CaseStudy";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Resume from "./components/Resume";
import Profiles from "./components/Profiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useScrollSpy } from "./hooks";

export default function App() {
  const activeSection = useScrollSpy();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Header activeSection={activeSection} />

      <main id="main" tabIndex="-1">
        <Hero />
        <About />
        <Objective />
        <Education />
        <Skills />
        <Projects />
        <CaseStudy />
        <Experience />
        <Certifications />
        <Achievements />
        <Resume />
        <Profiles />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
