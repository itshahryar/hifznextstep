"use client";

import React from "react";
import { FadeInUp } from "./MotionPrimitives";

export default function FilterBar() {
  return (
    <FadeInUp className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
          03 · Three Textbooks
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#0F172A] sm:text-[1.75rem]">
          Core Bridge Textbooks
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Click any of the three bridge volumes to download its textbook PDF.
        </p>
      </div>
    </FadeInUp>
  );
}
