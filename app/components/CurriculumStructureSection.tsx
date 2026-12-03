"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

const STAGES = [
  {
    number: "01",
    step: "Stage 01",
    title: "Diagnostic & Core Foundations",
    duration: "Weeks 1–6",
    summary:
      "Establish baseline fluency in number systems, sentence structure, and scientific observation habits alongside daily Quran revision.",
    topics: [
      "Whole numbers, integers & mental arithmetic",
      "Parts of speech & core clause architecture",
      "SI measurements & the scientific method",
    ],
  },
  {
    number: "02",
    step: "Stage 02",
    title: "Conceptual Bridge & Analysis",
    duration: "Weeks 7–14",
    summary:
      "Transition from foundational recall into multi-step reasoning, laboratory models, and structured academic paragraph writing.",
    topics: [
      "Ratios, proportions & algebraic expressions",
      "States of matter, atoms & cellular biology",
      "Root vocabulary & reading comprehension",
    ],
  },
  {
    number: "03",
    step: "Stage 03",
    title: "Applied Mastery & Placement",
    duration: "Weeks 15–20",
    summary:
      "Synthesize all three disciplines through timed problem sets, integrated science inquiry, and full secondary placement readiness.",
    topics: [
      "Linear equations & word-problem modeling",
      "Forces, motion & energy conservation",
      "Structured multi-paragraph essays & mock exams",
    ],
  },
];

interface Stage3DCardProps {
  stage: (typeof STAGES)[number];
  isLast: boolean;
}

function Stage3DCard({ stage, isLast }: Stage3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 8,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className="relative [perspective:1100px]">
      {/* Subtle 3D connector arrow between stages on desktop */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-11 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-blue-200 bg-white text-[#2563EB] shadow-xs lg:flex"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      )}

      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.active
            ? "transform 80ms ease-out, box-shadow 200ms ease, border-color 200ms ease"
            : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease, border-color 250ms ease",
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-10px_rgba(15,23,42,0.09),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[#2563EB]/45 hover:shadow-[0_22px_44px_-14px_rgba(29,78,216,0.22),0_4px_12px_-2px_rgba(15,23,42,0.06)] [transform-style:preserve-3d]"
      >
        {/* Subtle 3D specular spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(37, 99, 235, 0.08), transparent 70%)`,
          }}
        />

        {/* Top Row: 3D Extruded Stage Cube + Duration Pill */}
        <div className="relative flex items-center justify-between [transform:translateZ(18px)]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] font-mono text-sm font-bold text-white ring-1 ring-inset ring-white/30 shadow-[0_5px_0_#1E40AF,0_10px_18px_-4px_rgba(29,78,216,0.4)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_7px_0_#1E40AF,0_14px_22px_-4px_rgba(29,78,216,0.48)]">
              {stage.number}
            </div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              {stage.step}
            </span>
          </div>

          <span className="rounded-full border border-blue-200/80 bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#1D4ED8]">
            {stage.duration}
          </span>
        </div>

        {/* Title & Summary */}
        <div className="relative mt-5 [transform:translateZ(14px)]">
          <h3 className="font-serif text-[17px] font-bold leading-snug text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8]">
            {stage.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{stage.summary}</p>
        </div>

        {/* Tactile Topic Rows */}
        <ul className="relative mt-5 space-y-2 border-t border-slate-100 pt-4 [transform:translateZ(10px)]">
          {stage.topics.map((topic, i) => (
            <li
              key={i}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-slate-700 transition-colors duration-200 group-hover:border-slate-200 group-hover:bg-white"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] shadow-[0_0_0_3px_rgba(219,234,254,0.9)]" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CurriculumStructureSection() {
  return (
    <section
      id="curriculum"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F1F5F9] py-14 sm:py-16"
    >
      {/* Subtle 3D dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            06 · Curriculum Structure
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.85rem]">
            Three-Stage Learning Roadmap
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            A clear, step-by-step progression guiding students from initial diagnostic placement
            to secondary classroom confidence.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STAGES.map((stage, index) => (
            <Stage3DCard
              key={stage.step}
              stage={stage}
              isLast={index === STAGES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
