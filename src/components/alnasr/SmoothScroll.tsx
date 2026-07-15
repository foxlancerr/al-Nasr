"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect reduced-motion: skip inertia scroll, use native scrollbar.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    // Tuned for buttery, weighted-smooth scrolling.
    // Duration 1.2s gives the page "physical mass" without feeling laggy.
    // Custom easing: fast attack, gentle settle (the signature SOTD feel).
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: 0.1,
      gestureOrientation: "vertical",
      orientation: "vertical",
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger when fonts/images load — prevents janky layout
    // shifts from breaking pinned sections.
    if ("fonts" in document) {
      (document as any).fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());
    // Refresh after a delay too — lets late-loading YouTube thumbnails settle.
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 1500);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      clearTimeout(refreshTimer);
      window.removeEventListener("load", () => ScrollTrigger.refresh());
    };
  }, []);

  return <>{children}</>;
}
