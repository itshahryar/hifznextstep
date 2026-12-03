"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { BOOKS, TIMELINE_MONTHS, type Book } from "../data/libraryData";

interface AcademicTimelineProps {
  onSelectBook: (book: Book) => void;
}

const PHASES = [
  "All Phases",
  "Phase I: Foundational Bridge",
  "Phase II: Core Analytical",
  "Phase III: Secondary Mastery",
] as const;

export default function AcademicTimeline({ onSelectBook }: AcademicTimelineProps) {
  const [selectedPhase, setSelectedPhase] = useState<(typeof PHASES)[number]>("All Phases");

  const visibleMonths =
    selectedPhase === "All Phases"
      ? TIMELINE_MONTHS
      : TIMELINE_MONTHS.filter((m) => m.phase === selectedPhase);

  return (
    <section
      id="timeline"
      className="mt-20 border-y border-slate-200 bg-[#F8FAFC] py-16"
      aria-label="12-Month Academic Bridge Timeline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Year-Long Progression
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#0F172A] sm:text-4xl">
              12-Month Academic Bridge Timeline
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              A carefully paced 3-phase roadmap taking recent Huffaz from foundational numeracy
              and grammar in Month 1 to full secondary / O-Level readiness by Month 12.
            </p>
          </div>

          {/* Phase Selector */}
          <div className="flex flex-wrap gap-2">
            {PHASES.map((phase) => {
              const active = selectedPhase === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setSelectedPhase(phase)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#1D4ED8] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                  }`}
                >
                  {phase}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleMonths.map((item) => {
            const linkedBooks = BOOKS.filter((b) => item.bookIds.includes(b.id));

            return (
              <div
                key={item.month}
                className="flex flex-col rounded-lg border border-slate-200 border-t-2 border-t-[#1D4ED8] bg-white p-5 transition-colors duration-200 hover:border-[#2563EB]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    {item.label}
                  </span>
                  <span className="rounded border border-blue-200 bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#1D4ED8]">
                    {item.phase.split(":")[0]}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-lg font-bold text-[#0F172A]">
                  {item.focus}
                </h3>

                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  {item.milestones.map((ms, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{ms}</span>
                    </li>
                  ))}
                </ul>

                {linkedBooks.length > 0 && (
                  <div className="mt-auto pt-4">
                    {linkedBooks.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="flex w-full items-center justify-between gap-2 rounded-md border border-blue-200 bg-[#EFF6FF] px-3 py-2 text-left text-xs font-semibold text-[#1D4ED8] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                      >
                        <span className="truncate">{book.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
