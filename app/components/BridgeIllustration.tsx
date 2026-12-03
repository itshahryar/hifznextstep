"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Animated bridge illustration for Section 02.
 * The bridge arch & deck periodically lift (disconnecting) and drop back down
 * to "hit" and energize the right-side books like an electrical connection.
 */
export default function BridgeIllustration() {
  const [connected, setConnected] = useState(true);

  useEffect(() => {
    // Cycle: connected (2.4s) -> lifted/disconnected (1.2s) -> snap down & energize
    const interval = setInterval(() => {
      setConnected((prev) => !prev);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="110 150 980 510"
      className="w-full max-w-[310px] select-none overflow-visible"
      role="img"
      aria-label="Animated academic bridge connecting foundational and secondary books"
    >
      <defs>
        <filter id="bridge-shadow" x="-30%" y="-40%" width="160%" height="220%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="12"
            floodColor="#0f172a"
            floodOpacity="0.14"
          />
        </filter>
        <filter id="electric-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Left Book Stack (Foundational - always grounded) */}
      <g filter="url(#bridge-shadow)">
        <rect x="137" y="560" width="260" height="70" rx="12" fill="#ffffff" stroke="#cfdcff" strokeWidth="2" />
        <rect x="137" y="560" width="26" height="70" rx="12" fill="#0f172a" />
        <rect x="351" y="586" width="30" height="5" rx="2.5" fill="#cfdcff" />
        <rect x="351" y="599" width="20" height="5" rx="2.5" fill="#cfdcff" />
      </g>
      <g filter="url(#bridge-shadow)">
        <rect x="153" y="490" width="240" height="70" rx="12" fill="#eaf0ff" stroke="#cfdcff" strokeWidth="2" />
        <rect x="153" y="490" width="26" height="70" rx="12" fill="#2563eb" />
        <rect x="347" y="516" width="30" height="5" rx="2.5" fill="#ffffff" />
        <rect x="347" y="529" width="20" height="5" rx="2.5" fill="#ffffff" />
      </g>
      <g filter="url(#bridge-shadow)">
        <rect x="157" y="420" width="220" height="70" rx="12" fill="#ffffff" stroke="#cfdcff" strokeWidth="2" />
        <rect x="157" y="420" width="26" height="70" rx="12" fill="#0f172a" />
        <rect x="331" y="446" width="30" height="5" rx="2.5" fill="#cfdcff" />
        <rect x="331" y="459" width="20" height="5" rx="2.5" fill="#cfdcff" />
      </g>

      {/* Right Book Stack (Energizes when bridge connects, dims when bridge lifts) */}
      <g filter="url(#bridge-shadow)">
        <motion.rect
          x="803"
          y="560"
          width="260"
          height="70"
          rx="12"
          strokeWidth="2"
          animate={{
            fill: connected ? "#2563eb" : "#e2e8f0",
            stroke: connected ? "#93c5fd" : "#cbd5e1",
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
        <motion.rect
          x="803"
          y="560"
          width="26"
          height="70"
          rx="12"
          animate={{ fill: connected ? "#0f172a" : "#94a3b8" }}
          transition={{ duration: 0.35 }}
        />
        <rect x="1017" y="586" width="30" height="5" rx="2.5" fill="#ffffff" />
        <rect x="1017" y="599" width="20" height="5" rx="2.5" fill="#ffffff" />
      </g>

      <g filter="url(#bridge-shadow)">
        <motion.rect
          x="802"
          y="490"
          width="250"
          height="70"
          rx="12"
          strokeWidth="2"
          animate={{
            fill: connected ? "#0f172a" : "#f1f5f9",
            stroke: connected ? "#60a5fa" : "#cbd5e1",
          }}
          transition={{ duration: 0.35, delay: 0.04, ease: "easeOut" }}
        />
        <motion.rect
          x="802"
          y="490"
          width="26"
          height="70"
          rx="12"
          animate={{ fill: connected ? "#2563eb" : "#94a3b8" }}
          transition={{ duration: 0.35, delay: 0.04 }}
        />
        <rect x="1006" y="516" width="30" height="5" rx="2.5" fill="#cfdcff" />
        <rect x="1006" y="529" width="20" height="5" rx="2.5" fill="#cfdcff" />
      </g>

      <g filter="url(#bridge-shadow)">
        <motion.rect
          x="813"
          y="420"
          width="240"
          height="70"
          rx="12"
          strokeWidth="2"
          animate={{
            fill: connected ? "#dbeafe" : "#f8fafc",
            stroke: connected ? "#60a5fa" : "#cbd5e1",
          }}
          transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
        />
        <motion.rect
          x="813"
          y="420"
          width="26"
          height="70"
          rx="12"
          animate={{ fill: connected ? "#1d4ed8" : "#94a3b8" }}
          transition={{ duration: 0.35, delay: 0.08 }}
        />
        <motion.rect
          x="1007"
          y="446"
          width="30"
          height="5"
          rx="2.5"
          animate={{ fill: connected ? "#2563eb" : "#cbd5e1" }}
          transition={{ duration: 0.3 }}
        />
        <motion.rect
          x="1007"
          y="459"
          width="20"
          height="5"
          rx="2.5"
          animate={{ fill: connected ? "#2563eb" : "#cbd5e1" }}
          transition={{ duration: 0.3 }}
        />
      </g>

      {/* Contact Spark Ring on Right Terminal when bridge hits */}
      <motion.circle
        cx="808"
        cy="428"
        r="12"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3"
        filter="url(#electric-glow)"
        initial={false}
        animate={
          connected
            ? { scale: [0.4, 1.9], opacity: [0.95, 0] }
            : { scale: 0.4, opacity: 0 }
        }
        transition={{ duration: 0.55, ease: "easeOut" }}
        style={{ transformOrigin: "808px 428px" }}
      />

      {/* Animated Bridge Assembly (Lifts up to disconnect, snaps down to connect) */}
      <motion.g
        animate={{ y: connected ? 0 : -52 }}
        transition={
          connected
            ? { type: "spring", stiffness: 360, damping: 18, mass: 0.9 }
            : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {/* Suspension cables */}
        <line x1="440" y1="348.7" x2="440" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="490" y1="281.9" x2="490" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="540" y1="239.8" x2="540" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="590" y1="222.5" x2="590" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="640" y1="229.9" x2="640" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="690" y1="262.1" x2="690" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="740" y1="319.0" x2="740" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />
        <line x1="790" y1="400.7" x2="790" y2="420" stroke="#cfdcff" strokeWidth="5" strokeLinecap="round" />

        {/* Arch */}
        <motion.path
          d="M400 420 Q600 24 800 420"
          fill="none"
          strokeWidth="16"
          strokeLinecap="round"
          animate={{ stroke: connected ? "#2563eb" : "#64748b" }}
          transition={{ duration: 0.3 }}
        />

        {/* Electrical energy pulse traveling across the arch when connected */}
        {connected && (
          <motion.path
            d="M400 420 Q600 24 800 420"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#electric-glow)"
            strokeDasharray="60 500"
            initial={{ strokeDashoffset: 560, opacity: 0.9 }}
            animate={{ strokeDashoffset: -60, opacity: [0.9, 1, 0] }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}

        {/* Bridge Deck */}
        <g filter="url(#bridge-shadow)">
          <motion.rect
            x="392"
            y="416"
            width="416"
            height="24"
            rx="12"
            animate={{ fill: connected ? "#0f172a" : "#475569" }}
            transition={{ duration: 0.3 }}
          />
        </g>
      </motion.g>
    </svg>
  );
}
