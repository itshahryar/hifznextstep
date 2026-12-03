"use client";

import React from "react";
import { ArrowRight, BookOpen, FlaskConical, Plus, Sparkles } from "lucide-react";
import { BOOKS } from "../data/libraryData";
import BookCover from "./BookCover";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const STEP_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    tagline: string;
    offsetClass: string;
    zClass: string;
  }
> = {
  Mathematics: {
    icon: Plus,
    tagline: "Algebraic concepts, worked examples",
    offsetClass: "sm:ml-auto sm:w-[74%]",
    zClass: "z-10",
  },
  Sciences: {
    icon: FlaskConical,
    tagline: "Lab notebooks, diagnostic checkpoints",
    offsetClass: "sm:mx-auto sm:w-[74%] sm:-mt-3",
    zClass: "z-20",
  },
  English: {
    icon: BookOpen,
    tagline: "Grammar, essay rubrics, worksheets",
    offsetClass: "sm:mr-auto sm:w-[74%] sm:-mt-3",
    zClass: "z-30",
  },
};

export default function HeroSection() {
  return (
    <section id="overview" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & Actions */}
          <FadeInUp immediate className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span>After Hifz Academic Bridge</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Step Into a World of Academic Excellence
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              A focused three-volume curriculum in Mathematics, Sciences, and English—authored
              specifically to help Huffaz transition into formal secondary classrooms with clarity and
              confidence.
            </p>

            {/* Restrained Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#textbooks"
                className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF] sm:text-sm"
              >
                <span>Explore Textbooks</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="text-xs font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] sm:text-sm"
              >
                Read program overview
              </a>
            </div>

            {/* Clean Typographic Metadata Strip */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200 pt-5">
              <div>
                <div className="font-serif text-lg font-bold text-[#0F172A] sm:text-xl">
                  3 Volumes
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">Custom-authored texts</div>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <div className="font-serif text-lg font-bold text-[#0F172A] sm:text-xl">
                  3 Core Subjects
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">Math, Sciences, English</div>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <div className="font-serif text-lg font-bold text-[#0F172A] sm:text-xl">
                  Secondary Ready
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">Secondary placement aligned</div>
              </div>
            </div>
          </FadeInUp>

          {/* Right Column: Stepped 3D Book Cards Cascade */}
          <div className="relative lg:col-span-6">
            {/* Soft ambient glow behind the stepped cards (desktop only to save mobile GPU) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 hidden rounded-3xl opacity-70 blur-2xl sm:block"
              style={{
                background:
                  "radial-gradient(circle at 60% 45%, rgba(37, 99, 235, 0.12), transparent 65%)",
              }}
            />

            <StaggerContainer
              immediate
              staggerDelay={0.1}
              className="relative flex flex-col gap-4 py-2 sm:gap-0 [perspective:1200px]"
            >
              {BOOKS.map((book) => {
                const meta = STEP_META[book.subject] ?? {
                  icon: BookOpen,
                  tagline: book.subtitle,
                  offsetClass: "",
                  zClass: "z-10",
                };
                const Icon = meta.icon;

                return (
                  <StaggerItem key={book.id} className={`${meta.offsetClass} ${meta.zClass}`}>
                    <a
                      href={book.pdfUrl}
                      download
                      className="group relative flex w-full items-center justify-between gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-[0_18px_40px_-14px_rgba(15,23,42,0.12),0_4px_12px_-4px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 sm:p-4.5 sm:[transform:rotateX(4deg)_rotateY(-6deg)_rotateZ(-1.5deg)] hover:z-40 hover:-translate-y-1.5 hover:border-[#2563EB]/45 hover:shadow-[0_26px_50px_-14px_rgba(29,78,216,0.22),0_6px_16px_-4px_rgba(15,23,42,0.08)] sm:hover:[transform:rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)_translateY(-6px)] focus:outline-none"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border border-blue-200/80 bg-[#EFF6FF] text-[#2563EB] transition-colors duration-200 group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </div>

                        <h3 className="mt-2.5 font-serif text-base font-bold leading-tight text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] sm:text-[18px]">
                          {book.subject}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-slate-500">{meta.tagline}</p>
                      </div>

                      {/* Compact book cover thumbnail */}
                      <div className="w-13 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:w-14">
                        <BookCover book={book} size="sm" />
                      </div>
                    </a>
                  </StaggerItem>
                );
              })}

              {/* Floating methodology pill */}
              <StaggerItem className="z-40 mt-1 flex justify-end sm:-mt-3 sm:pr-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_24px_-6px_rgba(29,78,216,0.45)] ring-1 ring-white/20">
                  <Sparkles className="h-3.5 w-3.5 text-blue-100" />
                  <span>Memory-to-Analysis Method</span>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
