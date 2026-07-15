"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const TAGS = [
  "Spoken English",
  "IELTS",
  "PTE",
  "Digital Marketing",
  "Career Build-Up",
  "Female Batches",
  "Online Classes",
  "2-Week Interview Course",
  "Presentation Skills",
  "Chakdara · Malakand · KPK",
];

export default function TrustTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Duplicate the track once for a seamless -50% loop.
    const track = trackRef.current!;
    const clone = track.cloneNode(true) as HTMLElement;
    clone.setAttribute("aria-hidden", "true");
    wrapRef.current!.appendChild(clone);

    tweenRef.current = gsap.to(wrapRef.current, {
      xPercent: -50,
      duration: 45,
      ease: "none",
      repeat: -1,
    });

    // Pause on hover/focus, and when tab hidden.
    const pause = () => tweenRef.current?.pause();
    const resume = () => tweenRef.current?.resume();
    const onVisibility = () =>
      document.hidden ? pause() : resume();

    wrapRef.current!.parentElement!.addEventListener("mouseenter", pause);
    wrapRef.current!.parentElement!.addEventListener("mouseleave", resume);
    wrapRef.current!.parentElement!.addEventListener("focusin", pause);
    wrapRef.current!.parentElement!.addEventListener("focusout", resume);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      tweenRef.current?.kill();
      wrapRef.current!.parentElement!.removeEventListener("mouseenter", pause);
      wrapRef.current!.parentElement!.removeEventListener("mouseleave", resume);
      wrapRef.current!.parentElement!.removeEventListener("focusin", pause);
      wrapRef.current!.parentElement!.removeEventListener("focusout", resume);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const renderTags = () =>
    TAGS.map((t) => (
      <span
        key={t}
        className="inline-flex items-center gap-4 font-display text-2xl md:text-3xl text-paper whitespace-nowrap"
      >
        <span className="text-gold text-base">✦</span>
        {t}
      </span>
    ));

  return (
    <div
      className="bg-flag text-paper py-5 md:py-6 overflow-hidden border-y border-gold/30"
      aria-label="Course categories"
    >
      <div ref={wrapRef} className="flex w-max">
        <div ref={trackRef} className="flex items-center gap-10 px-5">
          {renderTags()}
        </div>
      </div>
    </div>
  );
}
