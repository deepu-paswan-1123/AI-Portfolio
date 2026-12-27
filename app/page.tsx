"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { LoadingScreen } from "@/components/Common/LoadingScreen";
import { AmbientWeatherOverlay } from "@/components/Common/AmbientWeatherOverlay";
import { SectionReveal } from "@/components/Common/SectionReveal";
import { BackgroundCanvas } from "@/components/3D/BackgroundCanvas";
import { TopBar } from "@/components/Navigation/TopBar";
import { LeftRail } from "@/components/Navigation/LeftRail";
import { RightRail } from "@/components/Navigation/RightRail";
import { BottomNav } from "@/components/Navigation/BottomNav";

import { HeroSection } from "@/components/Sections/HeroSection";
import { AboutSection } from "@/components/Sections/AboutSection";
import { SkillsSection } from "@/components/Sections/SkillsSection";
import { ProjectsSection } from "@/components/Sections/ProjectsSection";
import { CertificatesSection } from "@/components/Sections/CertificatesSection";
import { TestimonialsSection } from "@/components/Sections/TestimonialsSection";
import { AwardsSection } from "@/components/Sections/AwardsSection";
import { ContactSection } from "@/components/Sections/ContactSection";
import { AIAssistantModal } from "@/components/AI/AIAssistantModal";
import { FloatingAITrigger } from "@/components/AI/FloatingAITrigger";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [navSettled, setNavSettled] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;
    const t = window.setTimeout(() => setNavSettled(true), 1250);
    return () => window.clearTimeout(t);
  }, [isLoaded]);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Sci-Fi Loading Screen Boot Sequence */}
      <LoadingScreen onComplete={() => setIsLoaded(true)} />

      {/* Fixed Fullscreen 3D Background Canvas */}
      <BackgroundCanvas />

      {/* Falling Petals, Snowflakes & Cool Mist Rain Overlay */}
      <AmbientWeatherOverlay active={isLoaded} />

      {/* Main App Scaffolding */}
      <div
        className={`relative z-10 flex min-h-screen flex-col transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Top Header Navigation — Glides in on Load (transform clears cleanly so fixed stays viewport-locked) */}
        <div
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: navSettled
              ? "none"
              : isLoaded
              ? "translateY(0px)"
              : "translateY(-28px)",
            transition:
              "opacity 0.65s ease 0.05s, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.05s",
          }}
        >
          <TopBar onOpenAI={() => setAiModalOpen(true)} />
        </div>

        {/* Desktop Side Rails — Slide in from Edges on Load */}
        <div
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: navSettled
              ? "none"
              : isLoaded
              ? "translateX(0px)"
              : "translateX(-32px)",
            transition:
              "opacity 0.7s ease 0.2s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}
        >
          <LeftRail />
        </div>
        <div
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: navSettled
              ? "none"
              : isLoaded
              ? "translateX(0px)"
              : "translateX(32px)",
            transition:
              "opacity 0.7s ease 0.2s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}
        >
          <RightRail />
        </div>

        {/* Page Sections (Untouched internals — choreographed load & scroll reveals!) */}
        <main className="flex-1 w-full flex flex-col">
          <SectionReveal variant="hero" active={isLoaded} delay={0.12}>
            <HeroSection />
          </SectionReveal>
          <SectionReveal variant="lift3d">
            <AboutSection />
          </SectionReveal>
          <SectionReveal variant="slideLeft">
            <SkillsSection />
          </SectionReveal>
          <SectionReveal variant="zoomCurtain">
            <ProjectsSection />
          </SectionReveal>
          <SectionReveal variant="slideRight">
            <CertificatesSection />
          </SectionReveal>
          <SectionReveal variant="aperture">
            <TestimonialsSection />
          </SectionReveal>
          <SectionReveal variant="lift3d">
            <AwardsSection />
          </SectionReveal>
          <SectionReveal variant="zoomRise">
            <ContactSection />
          </SectionReveal>
        </main>

        {/* Floating Quick AI Assistant Orb — Pops in on Load */}
        <div
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: navSettled
              ? "none"
              : isLoaded
              ? "scale(1)"
              : "scale(0.75)",
            transition:
              "opacity 0.65s ease 0.42s, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.42s",
          }}
        >
          <FloatingAITrigger onOpen={() => setAiModalOpen(true)} />
        </div>

        {/* Bottom Floating Glass Navigation — Rises in on Load */}
        <div
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: navSettled
              ? "none"
              : isLoaded
              ? "translateY(0px)"
              : "translateY(36px)",
            transition:
              "opacity 0.7s ease 0.3s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          }}
        >
          <BottomNav />
        </div>

        {/* Interactive Cybernetic AI Assistant Modal */}
        <AIAssistantModal
          isOpen={aiModalOpen}
          onClose={() => setAiModalOpen(false)}
        />
      </div>
    </>
  );
}

