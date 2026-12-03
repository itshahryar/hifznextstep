"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import type { Book } from "../data/libraryData";
import BookCover from "./BookCover";

interface BookDetailsModalProps {
  book: Book | null;
  onClose: () => void;
}

type ModalTab = "overview" | "chapters" | "excerpt";

export default function BookDetailsModal({ book, onClose }: BookDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");

  useEffect(() => {
    setActiveTab("overview");
  }, [book?.id]);

  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-[2px] p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          aria-label="Close textbook details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Column */}
        <div className="flex shrink-0 flex-col items-center justify-between border-b border-slate-200 bg-[#F8FAFC] p-6 md:w-[300px] md:border-b-0 md:border-r">
          <div className="w-full max-w-[205px]">
            <BookCover book={book} size="lg" />
          </div>

          <div className="mt-6 w-full space-y-2.5 rounded-md border border-slate-200 bg-white p-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Volume</span>
              <span className="font-semibold text-[#0F172A]">Book {book.month}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Length</span>
              <span className="font-semibold text-[#0F172A]">{book.pages} Pages</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Equivalency</span>
              <span className="text-right font-semibold text-[#0F172A]">{book.level}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2">
              <span className="text-slate-500">ISBN</span>
              <span className="font-mono text-[11px] text-slate-800">{book.isbn}</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          <div className="border-b border-slate-200 px-6 pb-0 pt-6 pr-14">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded border border-blue-200 bg-[#EFF6FF] px-2.5 py-0.5 font-semibold text-[#1D4ED8]">
                {book.subject}
              </span>
              <span className="text-slate-500">· {book.term}</span>
            </div>

            <h2
              id="modal-book-title"
              className="mt-2 font-serif text-2xl font-bold leading-tight text-[#0F172A] sm:text-3xl"
            >
              {book.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-600">{book.subtitle}</p>
            <p className="mt-1 text-xs text-slate-500">
              By <span className="font-semibold text-[#0F172A]">{book.author}</span> ·{" "}
              {book.edition}
            </p>

            {/* Clean Underline Tabs */}
            <div className="mt-5 flex gap-6 border-t border-slate-100 pt-1">
              {[
                { id: "overview" as const, label: "Overview & Outcomes" },
                { id: "chapters" as const, label: `Chapters (${book.chapters.length})` },
                { id: "excerpt" as const, label: "Sample Page" },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 py-2.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#1D4ED8] text-[#1D4ED8]"
                        : "border-transparent text-slate-500 hover:text-[#0F172A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Course Synopsis
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {book.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Key Learning Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {book.outcomes.map((outcome, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-[#F8FAFC] p-3 text-sm text-slate-800"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "chapters" && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Table of Contents
                </h3>
                <div className="mt-3 divide-y divide-slate-200 rounded-md border border-slate-200">
                  {book.chapters.map((ch) => (
                    <div
                      key={ch.number}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                          {ch.number}
                        </span>
                        <span className="font-medium text-[#0F172A]">{ch.title}</span>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-500">
                        {ch.pages}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "excerpt" && (
              <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="border-b border-slate-200 pb-3 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  <span>{book.sampleExcerpt.chapterTitle}</span>
                </div>

                <h4 className="mt-4 font-serif text-2xl font-bold text-[#0F172A]">
                  {book.sampleExcerpt.heading}
                </h4>

                <div className="mt-3 space-y-3 font-serif text-[16px] leading-relaxed text-slate-700">
                  {book.sampleExcerpt.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-5 rounded-md border-l-4 border-[#1D4ED8] bg-white p-4 shadow-2xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Academy Study Note
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {book.sampleExcerpt.callout}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 bg-[#F8FAFC] px-6 py-3.5">
            <span className="text-xs text-slate-500">
              Printed & Digital Classroom Edition
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
