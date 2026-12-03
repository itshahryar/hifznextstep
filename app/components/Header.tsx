"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import AcademySealLogo from "./AcademySealLogo";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Textbooks", href: "#textbooks" },
  { label: "Outcomes", href: "#outcomes" },
  { label: "Faculty", href: "#authors" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <AcademySealLogo className="h-9 w-9 shrink-0" />
          <div className="flex flex-col">
            <span className="font-serif text-[15px] font-semibold tracking-tight text-[#0F172A] leading-none sm:text-[17px]">
              Al-Hasanain Islamic Institute (Jamia Al-Hasanain)
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#2563EB] underline decoration-[#2563EB]/70 underline-offset-[3px] leading-none transition-colors group-hover:text-[#1D4ED8] group-hover:decoration-[#1D4ED8]">
              After Hifz Academic Bridge
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13px] font-medium text-slate-600 transition-colors duration-200 hover:text-[#1D4ED8] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-[#1D4ED8] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden items-center md:flex">
          <a
            href="#enroll"
            className="inline-flex items-center rounded-md bg-[#1D4ED8] px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            Enroll Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enroll"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Enroll Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
