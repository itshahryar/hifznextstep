"use client";

import React, { useRef } from "react";
import { Brain, Clock, FileCheck2, Layers } from "lucide-react";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const BENEFITS = [
  {
    step: "01",
    icon: Brain,
    title: "Memory-to-Analysis Method",
    description:
      "Connects new algebraic, scientific, and grammatical concepts to structured pattern recognition—the exact skill Huffaz already excel at.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Zero Unnecessary Filler",
    description:
      "Every chapter is distilled to high-yield concepts, worked examples, and targeted practice sets—eliminating years of repetitive primary-school material.",
  },
  {
    step: "03",
    icon: Clock,
    title: "Respects Daily Revision",
    description:
      "Paced so students can maintain their daily Quran revision (Muraja’ah) alongside focused academic study without burnout.",
  },
  {
    step: "04",
    icon: FileCheck2,
    title: "Exam & Classroom Ready",
    description:
      "Includes diagnostic checkpoints, structured lab notebooks, and essay rubrics aligned with formal secondary expectations.",
  },
];

interface BenefitCardProps {
  item: (typeof BENEFITS)[number];
}

function Benefit3DCard({ item }: BenefitCardProps) {
  const Icon = item.icon;
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 8;
    const ry = (x - 0.5) * 10;
    card.style.transition = "transform 80ms ease-out, box-shadow 200ms ease, border-color 200ms ease";
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(240px circle at ${x * 100}% ${y * 100}%, rgba(37, 99, 235, 0.08), transparent 70%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition =
      "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 250ms ease, border-color 250ms ease";
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <div className="[perspective:1000px]">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_24px_-8px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-[#2563EB]/45 hover:shadow-[0_20px_40px_-14px_rgba(29,78,216,0.22),0_4px_12px_-2px_rgba(15,23,42,0.06)] [transform-style:preserve-3d]"
      >
        {/* Subtle 3D specular spotlight */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top row: 3D extruded icon pedestal + step index */}
        <div className="relative flex items-start justify-between [transform:translateZ(18px)]">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] text-white ring-1 ring-inset ring-white/30 shadow-[0_5px_0_#1E40AF,0_10px_18px_-4px_rgba(29,78,216,0.4)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_7px_0_#1E40AF,0_14px_24px_-4px_rgba(29,78,216,0.48)]">
            <Icon className="h-5 w-5 drop-shadow-xs" />
          </div>

          <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-400 transition-colors group-hover:border-blue-200 group-hover:bg-[#EFF6FF] group-hover:text-[#1D4ED8]">
            {item.step}
          </span>
        </div>

        {/* Content */}
        <div className="relative mt-5 [transform:translateZ(12px)]">
          <h3 className="font-serif text-[17px] font-bold leading-snug text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8]">
            {item.title}
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{item.description}</p>
        </div>

        {/* Bottom 3D accent bar */}
        <div
          aria-hidden="true"
          className="mt-auto pt-5"
        >
          <div className="h-1 w-8 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-14 group-hover:bg-gradient-to-r group-hover:from-[#2563EB] group-hover:to-[#60A5FA]" />
        </div>
      </div>
    </div>
  );
}

export default function WhyProgramSection() {
  return (
    <section
      id="why-program"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16"
    >
      {/* Subtle modern depth backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            04 · Why This Program
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.85rem]">
            Designed Around How Huffaz Learn Best
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Generic crash courses overlook a Hafiz’s unique cognitive strengths. Our bridge
            methodology turns disciplined memorization into rapid academic comprehension.
          </p>
        </FadeInUp>

        <StaggerContainer className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <Benefit3DCard item={item} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
