"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

/**
 * Viewport-gated dual-buffer seamless looping video.
 * Lazy-loads only when near the viewport and pauses when off-screen,
 * keeping mobile memory and CPU/GPU usage minimal.
 */
function SeamlessLoopVideo({ src }: { src: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState<0 | 1>(0);
  const refs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const switchingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activeVideo = refs[active].current;
    const idleVideo = refs[active === 0 ? 1 : 0].current;
    if (!activeVideo) return;

    if (inView) {
      activeVideo.play().catch(() => {});
    } else {
      activeVideo.pause();
      idleVideo?.pause();
    }
  }, [inView, active]);

  const handleTimeUpdate = (index: 0 | 1) => {
    if (!inView || index !== active || switchingRef.current) return;
    const current = refs[index].current;
    if (!current || !current.duration || Number.isNaN(current.duration)) return;

    if (current.duration - current.currentTime <= 0.45) {
      const nextIndex: 0 | 1 = index === 0 ? 1 : 0;
      const next = refs[nextIndex].current;
      if (next) {
        switchingRef.current = true;
        next.currentTime = 0;
        next.play().catch(() => {});
        setActive(nextIndex);
        setTimeout(() => {
          current.pause();
          switchingRef.current = false;
        }, 380);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-[#0F172A]"
    >
      {([0, 1] as const).map((idx) => (
        <video
          key={idx}
          ref={refs[idx]}
          src={inView ? src : undefined}
          muted
          playsInline
          preload={inView ? "metadata" : "none"}
          aria-hidden="true"
          onTimeUpdate={() => handleTimeUpdate(idx)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:scale-[1.04] ${
            active === idx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

const OUTCOME_GROUPS = [
  {
    subject: "Mathematics",
    video: "/videos/maths.mp4",
    goal: "Confident quantitative fluency & algebraic problem solving.",
    outcomes: [
      "Fluent arithmetic with integers, fractions & percentages",
      "Ratios, proportions & multi-step word problems",
      "Formulate and solve linear equations step-by-step",
    ],
  },
  {
    subject: "Sciences",
    video: "/videos/science.mp4",
    goal: "Scientific literacy across matter, cells & physical forces.",
    outcomes: [
      "Controlled investigations using standard SI units",
      "States of matter, atomic structure & chemical changes",
      "Cellular organelles, forces, motion & energy",
    ],
  },
  {
    subject: "English",
    video: "/videos/english.mp4",
    goal: "Clear academic reading, grammar & structured writing.",
    outcomes: [
      "Grammatically sound sentences & active voice",
      "600+ core academic words via Latin/Greek roots",
      "Cohesive, evidence-supported essays & paragraphs",
    ],
  },
];

export default function LearningOutcomesSection() {
  return (
    <section
      id="outcomes"
      className="border-b border-slate-200 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            05 · Learning Outcomes
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.75rem]">
            Measurable Academic Goals
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Clear, verifiable competencies achieved across all three bridge subjects for confident
            secondary placement.
          </p>
        </FadeInUp>

        <StaggerContainer
          staggerDelay={0.1}
          className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {OUTCOME_GROUPS.map((group) => (
            <StaggerItem key={group.subject} className="h-full">
              <article className="group flex h-full flex-row overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] shadow-[0_6px_20px_-10px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(29,78,216,0.18)]">
                {/* Portrait Looping Video Strip (dual-buffer seamless loop, zero black bars) */}
                <div className="relative w-28 shrink-0 overflow-hidden bg-[#0F172A] sm:w-32">
                  <SeamlessLoopVideo src={group.video} />
                </div>

                {/* Outcomes Content */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold tracking-tight text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8]">
                      {group.subject}
                    </h3>
                    <p className="mt-1 text-xs font-semibold leading-snug text-[#1D4ED8]">
                      {group.goal}
                    </p>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-slate-200/75 pt-2.5">
                    {group.outcomes.map((outcome, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-[11.5px] leading-snug text-slate-600"
                      >
                        <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-blue-200/70">
                          <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
