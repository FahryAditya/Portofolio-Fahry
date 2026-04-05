"use client";
import { useState, useCallback } from "react";

import LaunchScreen    from "./components/LaunchScreen";
import Starfield       from "./components/Starfield";
import Cursor          from "./components/Cursor";
import Navbar          from "./components/Navbar";
import HeroSection     from "./components/HeroSection";
import AboutSection    from "./components/AboutSection";
import SkillsSection   from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import CommunitySection from "./components/CommunitySection";
import ContactSection  from "./components/ContactSection";
import Footer          from "./components/Footer";

export default function Home() {
  const [launched, setLaunched] = useState(false);
  const handleLaunch = useCallback(() => setLaunched(true), []);

  return (
    <>
      {/* Launch screen — shows until countdown finishes */}
      {!launched && <LaunchScreen onComplete={handleLaunch} />}

      {/* Main site — rendered underneath (transition in) */}
      <div
        style={{
          opacity:    launched ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        {/* Global ambient elements */}
        <Starfield />
        <Cursor />

        {/* Navigation */}
        <Navbar />

        {/* Page sections — each handles its own scroll reveal */}
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <CommunitySection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
