import { useCallback, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import WhatIDo from "./components/WhatIDo.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import EducationLeadership from "./components/EducationLeadership.jsx";
import Certifications from "./components/Certifications.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectDetail from "./components/ProjectDetail.jsx";
import { PROJECTS } from "./data/portfolioData.js";

export default function App() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const closeDetail = useCallback(() => setSelectedProjectIndex(null), []);
  const nextDetail = useCallback(
    () =>
      setSelectedProjectIndex((currentIndex) =>
        (currentIndex + 1) % PROJECTS.length
      ),
    [],
  );

  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <WhatIDo />
        <Skills />
        <Projects onOpen={setSelectedProjectIndex} />
        <Experience />
        <EducationLeadership />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      {selectedProjectIndex !== null && (
        <ProjectDetail
          index={selectedProjectIndex}
          onClose={closeDetail}
          onNext={nextDetail}
        />
      )}
    </>
  );
}
