"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CinematicCurtainIntro from "./components/CinematicCurtainIntro";
import { MotionProvider } from "./components/MotionPrimitives";
import { BOOKS } from "./data/libraryData";

const AboutProgramSection = dynamic(() => import("./components/AboutProgramSection"));
const FilterBar = dynamic(() => import("./components/FilterBar"));
const BookGrid = dynamic(() => import("./components/BookGrid"));
const WhyProgramSection = dynamic(() => import("./components/WhyProgramSection"));
const LearningOutcomesSection = dynamic(() => import("./components/LearningOutcomesSection"));
const AuthorsSection = dynamic(() => import("./components/AuthorsSection"));
const EnrollmentCTASection = dynamic(() => import("./components/EnrollmentCTASection"));
const Footer = dynamic(() => import("./components/Footer"));

export default function HomePage() {
  return (
    <MotionProvider>
      <CinematicCurtainIntro />
      <div
        id="aha-main-app"
        className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-opacity duration-300"
      >
        <Header />

        <main className="flex-1">
          {/* 01 · Hero */}
          <HeroSection />

          {/* 02 · About the Program */}
          <AboutProgramSection />

          {/* 03 · Three Textbooks */}
          <section
            id="textbooks"
            className="border-b border-slate-200 bg-white py-12 sm:py-14"
            aria-label="Three Textbooks"
          >
            <FilterBar />
            <BookGrid books={BOOKS} />
          </section>

          {/* 04 · Why This Program */}
          <WhyProgramSection />

          {/* 05 · Learning Outcomes */}
          <LearningOutcomesSection />

          {/* Faculty & Authors */}
          <AuthorsSection />

          {/* Enrollment CTA */}
          <EnrollmentCTASection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionProvider>
  );
}
