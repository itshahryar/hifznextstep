"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import AcademySealLogo from "./AcademySealLogo";

const STORAGE_KEY = "aha_intro_seen_v1";

const PARTICLES = [
  // Mathematics
  { label: "π", kind: "math" },
  { label: "∑", kind: "math" },
  { label: "√", kind: "math" },
  { label: "∞", kind: "math" },
  { label: "∆", kind: "math" },
  // Sciences
  { label: "⚛", kind: "science" },
  { label: "⚗", kind: "science" },
  { label: "🧬", kind: "science" },
  { label: "⚡", kind: "science" },
  { label: "🔬", kind: "science" },
  // English
  { label: "A", kind: "english" },
  { label: "E", kind: "english" },
  { label: "Q", kind: "english" },
  { label: "R", kind: "english" },
  { label: "Z", kind: "english" },
] as const;

const VALANCE_TASSELS = [240, 480, 720, 960, 1200, 1440, 1680];

export default function CinematicCurtainIntro() {
  const [shouldShow, setShouldShow] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const ribbonAssemblyRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const particlesRef = useRef<(HTMLSpanElement | null)[]>([]);

  const swayTweenRef = useRef<gsap.core.Tween | null>(null);
  const startYRef = useRef(0);
  const pullDistanceRef = useRef(0);
  const pointerMovedRef = useRef(false);
  const triggeredRef = useRef(false);

  // Check first visit via localStorage
  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(STORAGE_KEY);
      if (!seen) {
        setShouldShow(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Responsive stage scale (matching reference proportions)
  useEffect(() => {
    if (!shouldShow) return;
    const updateScale = () => {
      const s = Math.min(window.innerWidth / 760, window.innerHeight / 861, 1.2);
      setStageScale(Math.max(0.4, s));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [shouldShow]);

  // Lock body scroll & animate gentle breeze sway + chevron pulse
  useEffect(() => {
    if (!shouldShow) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (ribbonAssemblyRef.current) {
        swayTweenRef.current = gsap.fromTo(
          ribbonAssemblyRef.current,
          { rotation: -1.4 },
          {
            rotation: 1.4,
            duration: 2.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            transformOrigin: "top center",
          }
        );
      }

      if (chevronRef.current) {
        gsap.to(chevronRef.current, {
          y: 7,
          duration: 1.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    }, containerRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [shouldShow]);

  const triggerReveal = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setDragging(false);

    // Reveal main app behind curtains & persist first-visit flag
    document.documentElement.classList.remove("aha-intro-pending");
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors
    }

    swayTweenRef.current?.kill();

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete: () => {
        document.body.style.overflow = "";
        setShouldShow(false);
      },
    });

    // 1. Fade & drift UI overlay cleanly
    if (uiRef.current) {
      tl.to(
        uiRef.current,
        {
          opacity: 0,
          y: 28,
          duration: 0.55,
          ease: "power2.in",
        },
        0
      );
    }

    // 2. Pull both royal-blue curtains sideways with GPU-accelerated fabric compression
    if (leftCurtainRef.current && rightCurtainRef.current) {
      tl.to(
        leftCurtainRef.current,
        {
          xPercent: -102,
          scaleX: 0.55,
          duration: 1.5,
          ease: "power3.inOut",
        },
        0.14
      );
      tl.to(
        rightCurtainRef.current,
        {
          xPercent: 102,
          scaleX: 0.55,
          duration: 1.5,
          ease: "power3.inOut",
        },
        0.14
      );
    }

    // 3. Release Math, Science & English butterfly particles in one lightweight batch
    const validParticles = particlesRef.current.filter(Boolean) as HTMLSpanElement[];
    if (validParticles.length > 0) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      gsap.set(validParticles, {
        opacity: 0,
        scale: 0.45,
        x: () => (Math.random() - 0.5) * 40,
        y: () => (Math.random() - 0.5) * 40,
      });

      tl.to(
        validParticles,
        {
          opacity: 0.95,
          scale: () => 0.85 + Math.random() * 0.35,
          duration: 0.32,
          stagger: 0.025,
          ease: "power2.out",
        },
        0.1
      )
        .to(
          validParticles,
          {
            x: () => (Math.random() - 0.5) * (vw * 0.72),
            y: () => -110 - Math.random() * (vh * 0.48),
            rotation: () => (Math.random() - 0.5) * 80,
            duration: 1.55,
            stagger: 0.025,
            ease: "sine.out",
          },
          0.1
        )
        .to(
          validParticles,
          {
            opacity: 0,
            duration: 0.5,
            stagger: 0.02,
            ease: "power1.in",
          },
          1.15
        );
    }

    // 4. Fade container cleanly at the end
    if (containerRef.current) {
      tl.to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: "none",
        },
        1.55
      );
    }
  };

  // Drag-down interaction on ribbon & seal
  useEffect(() => {
    if (!dragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (triggeredRef.current) return;
      const delta = Math.max(0, Math.min(120, e.clientY - startYRef.current));
      if (delta > 6) pointerMovedRef.current = true;
      pullDistanceRef.current = delta;

      if (ribbonAssemblyRef.current) {
        gsap.set(ribbonAssemblyRef.current, { y: delta, rotation: 0 });
      }

      // Subtle parting preview on curtains
      const partAmount = (delta / 120) * 2.5;
      if (leftCurtainRef.current && rightCurtainRef.current) {
        gsap.set(leftCurtainRef.current, { xPercent: -partAmount });
        gsap.set(rightCurtainRef.current, { xPercent: partAmount });
      }

      if (delta >= 56) {
        triggerReveal();
      }
    };

    const handlePointerUp = () => {
      if (triggeredRef.current) return;
      setDragging(false);

      // Trigger if dragged past threshold OR if user pressed/clicked the seal directly
      if (pullDistanceRef.current >= 42 || !pointerMovedRef.current) {
        triggerReveal();
        return;
      }

      pullDistanceRef.current = 0;
      if (ribbonAssemblyRef.current) {
        gsap.to(ribbonAssemblyRef.current, {
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
          onComplete: () => {
            swayTweenRef.current?.resume();
          },
        });
      }
      if (leftCurtainRef.current && rightCurtainRef.current) {
        gsap.to([leftCurtainRef.current, rightCurtainRef.current], {
          xPercent: 0,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [dragging]);

  const handleRibbonPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (triggeredRef.current) return;
    e.preventDefault();
    swayTweenRef.current?.pause();
    pointerMovedRef.current = false;
    startYRef.current = e.clientY - pullDistanceRef.current;
    setDragging(true);
  };

  if (!shouldShow) return null;

  // Rich royal-blue velvet curtain drape using the site's Navy & Cobalt palette
  const velvetCurtainStyle: React.CSSProperties = {
    backgroundImage: [
      "repeating-linear-gradient(90deg, rgba(2,6,23,0.52) 0px, rgba(15,23,42,0.18) 22px, rgba(96,165,250,0.12) 42px, rgba(255,255,255,0.06) 50px, rgba(29,78,216,0.15) 66px, rgba(2,6,23,0.48) 88px)",
      "linear-gradient(175deg, #061233 0%, #0F296E 36%, #1D4ED8 68%, #0B1D4A 100%)",
    ].join(", "),
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden select-none touch-none"
      aria-label="After Hifz Academic Bridge Program intro"
    >
      {/* Left Royal Velvet Curtain */}
      <div
        ref={leftCurtainRef}
        style={{ ...velvetCurtainStyle, transformOrigin: "left center" }}
        className="absolute inset-y-0 left-0 w-[50.2%] shadow-[6px_0_30px_rgba(0,0,0,0.55)]"
      />

      {/* Right Royal Velvet Curtain */}
      <div
        ref={rightCurtainRef}
        style={{ ...velvetCurtainStyle, transformOrigin: "right center" }}
        className="absolute inset-y-0 right-0 w-[50.2%] shadow-[-6px_0_30px_rgba(0,0,0,0.55)]"
      />

      {/* Floating Butterfly Particles (released on open) */}
      <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center overflow-hidden">
        {PARTICLES.map((item, idx) => (
          <span
            key={idx}
            ref={(el) => {
              particlesRef.current[idx] = el;
            }}
            className={`absolute font-serif font-bold opacity-0 drop-shadow-[0_2px_10px_rgba(15,23,42,0.5)] ${
              item.kind === "math"
                ? "text-xl text-[#F6E2A8] sm:text-2xl"
                : item.kind === "science"
                ? "text-lg text-sky-200 sm:text-xl"
                : "text-lg tracking-wider text-white sm:text-xl"
            }`}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Theatrical Spotlight, Vignette, Scalloped Valance & Ribbon Stage */}
      <div ref={uiRef} className="fixed inset-0 z-10">
        {/* Ambient Center Spotlight & Deep Outer Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 38% 55% at 50% 44%, rgba(143, 178, 255, 0.2), transparent 70%), radial-gradient(ellipse 75% 85% at 50% 48%, transparent 45%, rgba(1, 3, 12, 0.72) 100%)",
          }}
        />

        {/* Shared SVG Gradients */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <linearGradient id="aha-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8c6a2b" />
              <stop offset="0.3" stopColor="#f6e2a8" />
              <stop offset="0.52" stopColor="#b88f42" />
              <stop offset="0.75" stopColor="#ffefbd" />
              <stop offset="1" stopColor="#80601f" />
            </linearGradient>
            <linearGradient id="aha-valance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#030817" />
              <stop offset="0.55" stopColor="#102a66" />
              <stop offset="1" stopColor="#091a45" />
            </linearGradient>
            <filter id="aha-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
        </svg>

        {/* Top Scalloped Valance with Gold Trim & Tassels */}
        <svg
          className="pointer-events-none absolute left-0 top-0 h-[min(145px,16vh)] w-full drop-shadow-[0_12px_14px_rgba(0,0,0,0.65)]"
          viewBox="0 0 1920 150"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0H1920V62 Q1800 148 1680 62 Q1560 148 1440 62 Q1320 148 1200 62 Q1080 148 960 62 Q840 148 720 62 Q600 148 480 62 Q360 148 240 62 Q120 148 0 62Z"
            fill="url(#aha-valance)"
          />
          <path
            d="M0 62 Q120 148 240 62 Q360 148 480 62 Q600 148 720 62 Q840 148 960 62 Q1080 148 1200 62 Q1320 148 1440 62 Q1560 148 1680 62 Q1800 148 1920 62"
            fill="none"
            stroke="#b8954d"
            strokeWidth="12"
            strokeDasharray="2 3"
            transform="translate(0 6)"
          />
          <path
            d="M0 62 Q120 148 240 62 Q360 148 480 62 Q600 148 720 62 Q840 148 960 62 Q1080 148 1200 62 Q1320 148 1440 62 Q1560 148 1680 62 Q1800 148 1920 62"
            fill="none"
            stroke="url(#aha-gold)"
            strokeWidth="5"
          />
          {VALANCE_TASSELS.map((x) => (
            <g key={x} transform={`translate(${x} 60)`}>
              <circle r="9" fill="url(#aha-gold)" />
              <path d="M-5 7 L-11 46 Q0 52 11 46 L5 7Z" fill="url(#aha-gold)" />
              <path
                d="M-5 18V46M0 18V49M5 18V46"
                stroke="#7a5a22"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>

        {/* Centered Scaled Stage */}
        <div
          className="absolute left-1/2 top-0 h-[861px] w-[900px] origin-top"
          style={{
            transform: `translateX(-50%) scale(${stageScale})`,
          }}
        >
          {/* Swaying Ivory Silk Ribbon + Tails + 8-Pointed Gold Seal */}
          <div
            ref={ribbonAssemblyRef}
            onPointerDown={handleRibbonPointerDown}
            className={`absolute inset-x-0 top-0 h-[470px] ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {/* Ivory Silk Ribbon with Antique Gold Piping */}
            <div
              className="absolute left-[411px] top-[-200px] h-[490px] w-[78px] shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
              style={{
                background:
                  "linear-gradient(90deg, #b9ab8c, #f4ecda 14%, #fffdf6 30%, #e6dbc1 52%, #fffaf0 72%, #efe5ce 87%, #a99a78)",
              }}
            >
              <div
                className="absolute inset-y-0 left-[8px] w-[2px]"
                style={{
                  background: "linear-gradient(#8a6a2c, #e9cf8e, #a8843f)",
                  boxShadow: "4px 0 0 rgba(199,164,92,0.4)",
                }}
              />
              <div
                className="absolute inset-y-0 right-[8px] w-[2px]"
                style={{
                  background: "linear-gradient(#8a6a2c, #e9cf8e, #a8843f)",
                  boxShadow: "-4px 0 0 rgba(199,164,92,0.4)",
                }}
              />
            </div>

            {/* Forked Ribbon Tails */}
            <svg
              className="pointer-events-none absolute left-[390px] top-[385px]"
              width="120"
              height="62"
              viewBox="0 0 120 62"
              aria-hidden="true"
            >
              <path d="M30 0 L8 56 L25 47 L37 61 L60 6Z" fill="#e4d8bd" />
              <path d="M90 0 L112 56 L95 47 L83 61 L60 6Z" fill="#f3ead5" />
              <path
                d="M33 6L19 46M87 6L101 46"
                stroke="#b8954d"
                strokeWidth="2"
              />
            </svg>

            {/* 8-Pointed Gold & Navy Seal Medallion */}
            <button
              type="button"
              aria-label="Drag seal to unveil Bridge Program"
              className="absolute left-[361px] top-[240px] h-[178px] w-[178px] cursor-grab rounded-full border-0 bg-transparent drop-shadow-[0_18px_22px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:translate-y-1 active:translate-y-3 focus-visible:outline-2 focus-visible:outline-[#f0d99c]"
            >
              <AcademySealLogo className="h-[178px] w-[178px]" />
            </button>
          </div>

          {/* Editorial Title & Prompt */}
          <div className="pointer-events-none absolute top-[450px] w-full text-center text-[14px] font-semibold tracking-[0.55em] text-[#e3c783] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            AFTER HIFZ
          </div>
          <h1 className="pointer-events-none absolute top-[478px] w-full whitespace-nowrap px-8 text-center font-serif text-[46px] font-semibold leading-[1.1] text-[#fbf6ea] drop-shadow-[0_3px_18px_rgba(0,0,0,0.85)]">
            Academic Bridge Program
          </h1>

          {/* Gold Diamond Divider */}
          <svg
            className="pointer-events-none absolute left-[270px] top-[556px]"
            width="360"
            height="20"
            viewBox="0 0 360 20"
            aria-hidden="true"
          >
            <path d="M20 10H160M200 10H340" stroke="#c9a65c" strokeWidth="1" />
            <g fill="#e3c783">
              <path d="M180 1l9 9-9 9-9-9z" />
              <circle cx="164" cy="10" r="2" />
              <circle cx="196" cy="10" r="2" />
            </g>
          </svg>

          <div className="pointer-events-none absolute top-[594px] w-full px-6 text-center text-[13px] font-medium tracking-[0.36em] text-[#e8eefc] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            TAP OR DRAG SEAL TO UNVEIL
          </div>

          <svg
            ref={chevronRef}
            className="pointer-events-none absolute left-[438px] top-[626px]"
            width="24"
            height="14"
            viewBox="0 0 24 14"
            aria-hidden="true"
          >
            <path
              d="M3 3l9 8 9-8"
              fill="none"
              stroke="#e3c783"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
