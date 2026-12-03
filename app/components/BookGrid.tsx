"use client";

import React from "react";
import { Download } from "lucide-react";
import type { Book } from "../data/libraryData";
import BookCover from "./BookCover";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";

interface BookGridProps {
  books: Book[];
}

export default function BookGrid({ books }: BookGridProps) {
  return (
    <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-10">
        {books.map((book) => (
          <StaggerItem key={book.id}>
            <a
              href={book.pdfUrl}
              download
              className="group mx-auto block w-full max-w-[220px] cursor-pointer focus:outline-none"
            >
              {/* Compact Textbook Cover Image */}
              <div className="relative overflow-hidden rounded-r-md rounded-l-[2px] shadow-[0_10px_22px_-8px_rgba(15,23,42,0.14)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_28px_-8px_rgba(29,78,216,0.22)]">
                <BookCover book={book} size="sm" />

                {/* Subtle modern hover bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0F172A]/85 px-3 py-2 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span>Download PDF</span>
                  <Download className="h-3.5 w-3.5 text-[#60A5FA]" />
                </div>
              </div>

              {/* Minimal Editorial Caption */}
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {book.subject}
                </span>
                <span className="font-mono text-[10px] text-slate-400">{book.pages} pp</span>
              </div>
              <h3 className="mt-1 font-serif text-[15px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                {book.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-500">{book.author}</p>
            </a>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
