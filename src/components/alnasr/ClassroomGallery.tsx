"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Slide = {
  title: string;
  caption: string;
  category: string;
  img: string;
};

const SLIDES: Slide[] = [
  {
    title: "Presentation Day",
    caption: "Mr. Yasar delivers his first presentation — filmed, reviewed, rebuilt.",
    category: "Career Build-Up",
    img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Group Class",
    caption: "Conversation-first English practice — every student speaks, every session.",
    category: "Spoken English",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Female Batch",
    caption: "Separate female-only batches run in parallel with the main schedule.",
    category: "Female-Only Batch",
    img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Online Class",
    caption: "Online classes for students who cannot reach Chakdara in person.",
    category: "Online",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Exam Practice",
    caption: "IELTS & PTE mock exams — banded, scored, and reviewed one-on-one.",
    category: "IELTS · PTE",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Community",
    caption: "A small-town academy competing with national platforms by being local.",
    category: "Chakdara · Malakand",
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
  },
];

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
      // On mobile, the track becomes a horizontally swipeable strip.
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current!;
        const totalScroll = track.scrollWidth - window.innerWidth + 80; // 80 = horizontal padding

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
        // Mobile fallback — just make the track a horizontal scroller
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
          A filmstrip of moments from the academy — presentation days, group
          classes, female batches, and online sessions. Scroll to move through.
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
            {SLIDES.map((s, i) => (
              <article
                key={i}
                className="gallery-card relative shrink-0 w-[80vw] sm:w-[60vw] md:w-[440px] aspect-[4/5] rounded-lg overflow-hidden bg-ink/40"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url('${s.img}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold">
                    {s.category}
                  </span>
                  <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-paper/60">
                    {String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-paper/80 leading-relaxed">
                    {s.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
