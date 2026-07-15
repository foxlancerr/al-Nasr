"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VIDEOS, ytThumb, CHANNEL, ytWatch } from "@/lib/alnasr/assets";
import { openVideoModal } from "./VideoModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CareerSpotlight() {
  const root = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoWrap = useRef<HTMLButtonElement>(null);
  const videoInner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(bandRef.current, { clipPath: "inset(0 0 0 0)" });
        return;
      }

      // 1) Band opens from center outward (clip-path inset from 50% to 0)
      gsap.set(bandRef.current, { clipPath: "inset(0 50% 0 50%)" });
      gsap.to(bandRef.current, {
        clipPath: "inset(0 0% 0 0%)",
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      // 2) Content fades in on top, slightly delayed
      gsap.from(contentRef.current?.children ?? [], {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });

      // 3) Video clip-path reveal
      gsap.set(videoInner.current, { clipPath: "inset(0 100% 0 0)" });
      gsap.to(videoInner.current, {
        clipPath: "inset(0 0% 0 0)",
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: videoWrap.current, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-paper overflow-hidden"
    >
      {/* The full Flag Green band that "opens" from center */}
      <div
        ref={bandRef}
        className="absolute inset-0 bg-flag"
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left — copy */}
        <div ref={contentRef} className="text-paper">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Career Build-Up Spotlight
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[0.95] tracking-tight">
            The 2-Week Interview
            <br />
            <span className="italic text-gold">&amp; Presentation Course.</span>
          </h2>
          <p className="mt-6 text-paper/85 text-base md:text-lg leading-relaxed max-w-xl">
            Our most-proven career pillar — a real, currently-running short
            course where students film their first presentation, review it
            together, and rebuild it. From this seed we expanded into a full
            Career Build-Up track covering CV writing, mock interviews,
            LinkedIn and professional profile building, and workplace English.
          </p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              "CV & Resume Writing",
              "Mock Interviews",
              "Presentation Filming & Review",
              "LinkedIn Profile Building",
              "Workplace Communication",
              "Online & In-Person",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-paper/90">
                <span className="text-gold">✦</span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href={CHANNEL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 bg-gold text-ink font-semibold text-base px-7 py-3.5 rounded-full hover:bg-gold/90 transition-colors"
          >
            Reserve a Seat
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Right — real video frame, click to play */}
        <button
          ref={videoWrap}
          onClick={() =>
            openVideoModal(VIDEOS.career, "Presentation Skills — Career Build-Up")
          }
          className="relative aspect-[4/3] rounded-lg overflow-hidden bg-ink/30 group cursor-pointer text-left w-full"
          aria-label="Play presentation skills video"
        >
          <div
            ref={videoInner}
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${ytThumb(VIDEOS.career, "max")}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-paper">
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
              Presentation Day · Tap to Play
            </div>
            <div className="font-display text-lg md:text-xl">
              Every student speaks. Every session.
            </div>
          </div>
          {/* Play indicator */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-paper/80 flex items-center justify-center backdrop-blur-sm bg-ink/20 transition-transform duration-500 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 md:w-7 md:h-7 text-paper"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}
