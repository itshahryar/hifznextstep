import React from "react";

interface AcademySealLogoProps {
  className?: string;
}

export default function AcademySealLogo({ className = "h-9 w-9" }: AcademySealLogoProps) {
  return (
    <svg
      viewBox="-90 -90 180 180"
      className={className}
      role="img"
      aria-label="Al-Hasanain Islamic Institute (Jamia Al-Hasanain) seal"
    >
      <defs>
        <linearGradient id="aha-seal-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c6a2b" />
          <stop offset="0.3" stopColor="#f6e2a8" />
          <stop offset="0.52" stopColor="#b88f42" />
          <stop offset="0.75" stopColor="#ffefbd" />
          <stop offset="1" stopColor="#80601f" />
        </linearGradient>
      </defs>
      <g fill="url(#aha-seal-gold)">
        <rect x="-62" y="-62" width="124" height="124" rx="5" />
        <rect x="-62" y="-62" width="124" height="124" rx="5" transform="rotate(45)" />
      </g>
      <circle r="69" fill="url(#aha-seal-gold)" />
      <circle r="62" fill="#fffaf0" />
      <circle r="55" fill="#0b1f52" />
      <circle r="50" fill="none" stroke="url(#aha-seal-gold)" strokeWidth="1.2" />
      <circle
        r="59"
        fill="none"
        stroke="#b8954d"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="0 7.72"
      />
      {/* Gold Open Book Emblem */}
      <g
        fill="none"
        stroke="url(#aha-seal-gold)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M0 6 C-9 -2 -22 -3 -33 1 V24 C-22 20 -9 21 0 29 C9 21 22 20 33 24 V1 C22 -3 9 -2 0 6 V29" />
        <path d="M-26 8 C-19 7 -12 8 -7 12 M-26 15 C-19 14 -12 15 -7 19 M26 8 C19 7 12 8 7 12 M26 15 C19 14 12 15 7 19" />
      </g>
      {/* Gold Graduation Cap Emblem */}
      <g fill="url(#aha-seal-gold)">
        <path d="M0 -37 L28 -25 L0 -13 L-28 -25Z" />
        <path d="M-15 -17 V-7 Q0 1 15 -7 V-17 L0 -11Z" />
        <path d="M23 -24 h2.4 v15 h-2.4z M21 -10 h6.4 l1.5 7 h-9.4z" />
      </g>
    </svg>
  );
}
