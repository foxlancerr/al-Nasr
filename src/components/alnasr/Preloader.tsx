"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import StampSeal from "./StampSeal";

const PRELOADER_MS = 2400; // hard fallback so it never hangs

export default function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  // Lazy initial state — skip preloader entirely on repeat visits or reduced motion.
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return false;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return true;
    return !!sessionStorage.getItem("alnasr_preloader_seen");
  });

  useEffect(() => {
    if (done) return;
    sessionStorage.setItem("alnasr_preloader_seen", "1");

    // Hard fallback — never let the preloader hang.
    const fallback = window.setTimeout(() => setDone(true), PRELOADER_MS + 800);

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.set(wrapRef.current, { y: "0%" })
      .set(sealRef.current, { scale: 1.4, opacity: 0, rotate: -12 })
      .set(wordmarkRef.current, { opacity: 0, y: 12 })
      .to(
        sealRef.current,
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.55,
          ease: "back.out(1.4)",
        },
        0.1
      )
      .to(
        wordmarkRef.current,
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0.45
      )
      .to({}, { duration: 0.45 })
      .to(
        wrapRef.current,
        {
          yPercent: -100,
          duration: 0.7,
          ease: "power3.inOut",
        },
        "+=0"
      );

    return () => {
      window.clearTimeout(fallback);
      tl.kill();
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-paper"
    >
      <div ref={sealRef} className="text-gold w-24 h-24 md:w-28 md:h-28">
        <StampSeal variant="outline" />
      </div>
      <div
        ref={wordmarkRef}
        className="mt-6 text-center font-mono-num text-[10px] md:text-xs tracking-[0.4em] text-paper/80 uppercase"
      >
        Al-Nasr English Academy
      </div>
    </div>
  );
}
