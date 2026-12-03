"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeInUp } from "./MotionPrimitives";
import AcademySealLogo from "./AcademySealLogo";

export default function Footer() {
  return (
    <footer id="footer" className="mt-auto border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <FadeInUp className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <AcademySealLogo className="h-11 w-11 shrink-0" />
              <div>
                <div className="font-serif text-xl font-bold tracking-tight text-white">
                  Al-Hasanain Islamic Institute (Jamia Al-Hasanain)
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                  After Hifz Academic Bridge Program
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Empowering Huffaz-ul-Quran with structured, high-rigor academic textbooks in
              Mathematics, Sciences, and English—honoring sacred scholarship while preparing for
              global secondary excellence.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Academic Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>Green Town, Millat Road (Mehar Block), Faisalabad</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>curriculum@alhasanain.edu</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>+1 (555) 234-8910</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <p>Designed &amp; Developed by Muhammad Shahryar Amjad</p>
            <a
              href="https://www.linkedin.com/in/muhammad-shahryar-amjad-270185364/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammad Shahryar Amjad on LinkedIn"
              className="inline-flex h-6 w-6 items-center justify-center rounded bg-slate-800 text-slate-300 transition-colors hover:bg-[#1D4ED8] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
          <p className="font-mono text-[11px] text-[#60A5FA]">
            EduCore Publishers
          </p>
        </div>
      </FadeInUp>
    </footer>
  );
}
