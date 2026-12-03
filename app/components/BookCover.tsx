"use client";

import React from "react";
import type { Book } from "../data/libraryData";

interface BookCoverProps {
  book: Book;
  size?: "sm" | "lg";
}

export default function BookCover({ book, size = "sm" }: BookCoverProps) {
  const isLarge = size === "lg";

  return (
    <div
      className={`book-cover-minimal relative select-none overflow-hidden rounded-r-md rounded-l-[2px] border border-gray-200 bg-white ${
        isLarge ? "aspect-[3/4] w-full max-w-[300px]" : "aspect-[3/4] w-full"
      }`}
    >
      <img
        src={book.coverImage}
        alt={`${book.title} textbook cover`}
        className="h-full w-full object-cover"
      />
      {/* Subtle spine shadow overlay */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/15 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
