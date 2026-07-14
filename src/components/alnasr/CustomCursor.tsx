"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Desktop-only custom cursor — small dot + outer ring.
 * Ring scales up + tints gold when hovering interactive elements.
 * Completely disabled on touch / reduced-motion devices.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fineCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fineCursor || reducedMotion) return;

    document.documentElement.classList.add("cursor-enabled");

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    const xToDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3" });
    const xToRing = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xToDot(e.clientX - 3);
      yToDot(e.clientY - 3);
      xToRing(e.clientX - 18);
      yToRing(e.clientY - 18);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
        )
      ) {
        ring.classList.add("is-hover");
      }
    };
    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
        )
      ) {
        ring.classList.remove("is-hover");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    return () => {
      document.documentElement.classList.remove("cursor-enabled");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}
