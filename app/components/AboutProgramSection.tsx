"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, Target } from "lucide-react";
import { FadeInUp } from "./MotionPrimitives";
import BridgeIllustration from "./BridgeIllustration";

const PILLARS = [
  {
    icon: Compass,
    title: "Built Exclusively for Huffaz",
    description:
      "Turns disciplined Quran memorization habits into rapid analytical and problem-solving speed.",
  },
  {
    icon: BookOpen,
    title: "Focused Three-Subject Core",
    description:
      "Concentrates strictly on Mathematics, Sciences, and English without cognitive overload.",
  },
  {
    icon: Target,
    title: "Direct Secondary Readiness",
    description:
      "Bridges the exact conceptual gap between Hifz completion and formal secondary classrooms.",
  },
];

export default function AboutProgramSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-[#F1F5F9] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Intro + Bridge Illustration */}
          <FadeInUp className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              02 · About the Program
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.85rem] sm:leading-[1.2]">
              A Purposeful Bridge After Completing Hifz
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Standard primary textbooks feel too slow for Huffaz, while secondary curricula assume prior
              exposure. Our three custom-authored volumes bridge that exact gap with clarity and
              confidence.
            </p>

            <div className="-mt-4 -mb-6 sm:-mt-6 sm:-mb-8">
              <BridgeIllustration />
            </div>
          </FadeInUp>

          {/* Right Minimal Premium Cards with Gravity Drop & Landing Bounce */}
          <div className="grid grid-cols-1 gap-3.5 lg:col-span-7">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: -56, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    mass: 1.05,
                    delay: 0.08 + index * 0.14,
                  }}
                >
                  <div className="group flex items-center gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-[0_14px_28px_-12px_rgba(29,78,216,0.16)]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/80 bg-[#EFF6FF] text-[#1D4ED8] transition-colors duration-200 group-hover:border-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-bold text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-slate-500">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
