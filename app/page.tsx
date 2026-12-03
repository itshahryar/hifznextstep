"use client";

import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutProgramSection from "./components/AboutProgramSection";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import WhyProgramSection from "./components/WhyProgramSection";
import LearningOutcomesSection from "./components/LearningOutcomesSection";
import AuthorsSection from "./components/AuthorsSection";
import EnrollmentCTASection from "./components/EnrollmentCTASection";
import Footer from "./components/Footer";
import CinematicCurtainIntro from "./components/CinematicCurtainIntro";
import { MotionProvider } from "./components/MotionPrimitives";
import { BOOKS } from "./data/libraryData";

export default function HomePage() {
  return (
    <MotionProvider>
      <CinematicCurtainIntro />
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header />

      <main className="flex-1">
        {/* 01 · Hero */}
        <HeroSection />

        {/* 02 · About the Program */}
        <AboutProgramSection />

        {/* 03 · Three Textbooks */}
        <section id="textbooks" className="border-b border-slate-200 bg-white py-12 sm:py-14" aria-label="Three Textbooks">
          <FilterBar />

          <BookGrid books={BOOKS} />
        </section>

        {/* 04 · Why This Program */}
        <WhyProgramSection />

        {/* 05 · Learning Outcomes */}
        <LearningOutcomesSection />

        {/* Faculty & Authors */}
        <AuthorsSection />

        {/* 07 · Enrollment CTA */}
        <EnrollmentCTASection />
      </main>

      {/* 08 · Footer */}
      <Footer />
      </div>
    </MotionProvider>
  );
}
