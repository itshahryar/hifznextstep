"use client";

import React from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { FadeInUp } from "./MotionPrimitives";

export default function EnrollmentCTASection() {
  return (
    <section id="enroll" className="bg-[#F8FAFC] py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="rounded-lg border border-slate-200/90 border-l-4 border-l-[#1D4ED8] bg-white px-6 py-8 shadow-[0_4px_16px_rgba(15,23,42,0.05),0_1px_2px_rgba(15,23,42,0.04)] sm:px-8 sm:py-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.75rem]">
                Ready to Begin the Academic Bridge?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Equip your Hifz graduates with our complete three-volume curriculum in Mathematics,
                Sciences, and English—built for seamless entry into secondary education.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
              <a
                href="#textbooks"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF] sm:text-sm"
              >
                <BookOpen className="h-4 w-4" />
                <span>Inspect the 3 Textbooks</span>
              </a>
              <a
                href="#footer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:text-sm"
              >
                <span>Request Program Info</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
