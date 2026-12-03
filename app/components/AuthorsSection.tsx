"use client";

import React from "react";
import { AUTHORS } from "../data/libraryData";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export default function AuthorsSection() {
  return (
    <section
      id="authors"
      className="border-b border-slate-200 bg-white py-12 sm:py-14"
      aria-label="Faculty Authors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="border-b border-slate-200 pb-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Faculty & Authors
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.75rem]">
            Curriculum Authors & Educators
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm">
            Co-authored by subject-matter scholars and Huffaz educators who understand how
            students transition from memorization to analytical study.
          </p>
        </FadeInUp>

        <StaggerContainer staggerDelay={0.1} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {AUTHORS.map((author) => (
            <StaggerItem key={author.id} className="h-full">
              <article className="group flex h-full flex-col rounded-lg border border-slate-200/90 bg-[#F8FAFC] p-4.5 shadow-[0_2px_6px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-[0_8px_20px_rgba(29,78,216,0.08)]">
                <div className="flex items-start gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white ring-2 ring-blue-100/80 transition-all duration-200 group-hover:ring-[#2563EB]/40">
                    <img
                      src={author.avatar}
                      alt={author.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-base font-bold text-[#0F172A] transition-colors duration-200 group-hover:text-[#1D4ED8]">
                      {author.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#2563EB]">{author.title}</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">
                      {author.credentials}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">{author.bio}</p>

                <div className="mt-auto flex items-center justify-between border-t border-slate-200/70 pt-3 mt-4 text-[11px]">
                  <span className="rounded border border-blue-200 bg-[#EFF6FF] px-2 py-0.5 font-semibold text-[#1D4ED8]">
                    {author.specialty}
                  </span>
                  <span className="font-medium text-slate-500">{author.experience}</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
