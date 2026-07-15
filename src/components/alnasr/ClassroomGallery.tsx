"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLASSROOM_VIDEOS, ytThumb, ytWatch } from "@/lib/alnasr/assets";
import { openVideoModal } from "./VideoModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ClassroomGallery() {
  const root = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Heading reveal
      if (!prefersReduced) {
        gsap.from(headingRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        });
      }

      // Pin + horizontal scrub — desktop only (>= 900px).
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current!;
        const totalScroll = track.scrollWidth - window.innerWidth + 80;

        const tween = gsap.to(track, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${totalScroll}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Slight scale-up on cards crossing center
        const cards = track.querySelectorAll<HTMLDivElement>(".gallery-card");
        cards.forEach((card) => {
          gsap
            .fromTo(
              card,
              { scale: 0.94 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: tween,
                  start: "left center",
                  end: "right center",
                  scrub: true,
                },
              }
            );
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add("(max-width: 899px)", () => {
        const track = trackRef.current!;
        gsap.set(track, { x: 0 });
        const wrap = track.parentElement!;
        wrap.style.overflowX = "auto";
        wrap.style.scrollSnapType = "x mandatory";
        track.querySelectorAll<HTMLDivElement>(".gallery-card").forEach((c) => {
          c.style.scrollSnapAlign = "start";
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="classroom"
      className="bg-ink text-paper overflow-hidden"
    >
      {/* Heading */}
      <div
        ref={headingRef}
        className="px-6 md:px-10 pt-24 md:pt-36 pb-10 max-w-7xl mx-auto"
      >
        <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
          From The Classroom
        </span>
        <h2 className="mt-4 font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
          Real classes.
          <br />
          <span className="italic text-gold">Real students.</span>
        </h2>
        <div className="h-px w-24 bg-gold mt-4" />
        <p className="mt-6 text-paper/70 max-w-xl text-base md:text-lg leading-relaxed">
          A filmstrip of real moments from the academy&rsquo;s YouTube channel —
          presentation drills, fluency tips, classroom Q&amp;A, and live
          speaking practice. Tap any card to play the full clip.
        </p>
      </div>

      {/* Pin wrapper */}
      <div ref={pinRef} className="relative">
        <div className="overflow-hidden pb-24 md:pb-36">
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-10 pl-6 md:pl-10 pr-6 md:pr-10 will-change-transform"
            style={{ width: "max-content" }}
          >
            {CLASSROOM_VIDEOS.map((s, i) => (
              <button
                key={i}
                onClick={() => openVideoModal(s.id, s.title)}
                className="gallery-card group relative shrink-0 w-[80vw] sm:w-[60vw] md:w-[440px] aspect-[4/5] rounded-lg overflow-hidden bg-ink/40 text-left cursor-pointer"
                aria-label={`Play ${s.title}`}
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${ytThumb(s.id, "max")}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                {/* Play indicator overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gold/90 text-ink flex items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-xl">
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold bg-ink/40 backdrop-blur-sm px-2.5 py-1 rounded">
                    {s.category}
                  </span>
                  <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-paper/80 bg-ink/40 backdrop-blur-sm px-2.5 py-1 rounded">
                    {String(i + 1).padStart(2, "0")} / {String(CLASSROOM_VIDEOS.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight text-paper">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-paper/80 leading-relaxed">
                    {s.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Subscribe hint */}
        <div className="px-6 md:px-10 pb-10 md:pb-16 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-paper/60 text-sm max-w-md">
            All clips sourced directly from{" "}
            <a
              href={ytWatch(CLASSROOM_VIDEOS[0].id)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              the academy&rsquo;s YouTube channel
            </a>{" "}
            — subscribe for the latest classroom moments.
          </p>
          <a
            href="https://youtube.com/channel/UCXzo7Ew4Gtl6OTcOtcxpn7A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-gold/40 text-gold font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-gold hover:text-ink transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden>
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Visit YouTube Channel
          </a>
        </div>
      </div>
    </section>
  );
}
