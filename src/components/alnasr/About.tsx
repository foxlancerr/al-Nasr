"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";
import { openVideoModal } from "./VideoModal";
import { VIDEOS, ytThumb, AVATAR, ytWatch, CHANNEL_DESCRIPTION } from "@/lib/alnasr/assets";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const root = useRef<HTMLDivElement>(null);
  const photoWrap = useRef<HTMLDivElement>(null);
  const photoInner = useRef<HTMLDivElement>(null);
  const quoteMark = useRef<SVGPathElement>(null);
  const quoteLines = useRef<HTMLQuoteElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(photoInner.current, { clipPath: "inset(0 0 0 0)" });
        gsap.set(quoteMark.current, { strokeDashoffset: 0 });
        return;
      }

      // 1) Clip-path image reveal — wipe left-to-right
      gsap.set(photoInner.current, { clipPath: "inset(0 100% 0 0)" });
      gsap.to(photoInner.current, {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: photoWrap.current,
          start: "top 80%",
        },
      });

      // Subtle parallax on the inner photo
      gsap.to(photoInner.current, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: photoWrap.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2) Quotation mark stroke-draw
      const path = quoteMark.current!;
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power1.inOut",
        scrollTrigger: { trigger: quoteMark.current, start: "top 85%" },
      });

      // 3) Quote line-by-line reveal
      const lines = quoteLines.current!.querySelectorAll(".qline > span");
      gsap.set(lines, { y: 50, opacity: 0 });
      gsap.to(lines, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: { trigger: quoteLines.current, start: "top 80%" },
      });

      // 4) Body paragraphs fade in
      gsap.from(bodyRef.current!.children, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: bodyRef.current, start: "top 85%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="about"
      className="bg-paper text-ink py-24 md:py-36 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left — real YouTube thumbnail of presentation skills, click to play */}
        <button
          ref={photoWrap}
          onClick={() =>
            openVideoModal(VIDEOS.about, "Presentation Skills — Al-Nasr Classroom")
          }
          className="lg:col-span-5 relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-ink group cursor-pointer text-left"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 92%, 88% 100%, 0 100%)",
          }}
          aria-label="Play presentation skills video"
        >
          <div
            ref={photoInner}
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${ytThumb(VIDEOS.about, "max")}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden
          />
          {/* tinted overlay */}
          <div className="absolute inset-0 bg-ink/25 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-40" />
          {/* Play button — appears prominently */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold/90 text-ink flex items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-xl">
              <svg viewBox="0 0 24 24" className="w-7 h-7 md:w-8 md:h-8" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          {/* Caption */}
          <div className="absolute bottom-5 left-5 right-5 text-paper">
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-1">
              Play Real Classroom Clip
            </div>
            <div className="font-display text-base md:text-lg">
              Presentation Skills — Al-Nasr English Academy
            </div>
          </div>
          {/* Stamp bottom-right */}
          <div className="absolute bottom-5 right-5 w-14 h-14 md:w-16 md:h-16 text-gold opacity-80 pointer-events-none">
            <StampSeal />
          </div>
        </button>

        {/* Right — founder quote + story */}
        <div className="lg:col-span-7 flex flex-col">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Our Story
          </span>

          <svg
            viewBox="0 0 60 50"
            className="w-10 h-10 md:w-12 md:h-12 text-gold mt-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path
              ref={quoteMark}
              d="M14 38 C8 38 4 33 4 27 C4 19 9 12 17 8 M40 38 C34 38 30 33 30 27 C30 19 35 12 43 8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <blockquote
            ref={quoteLines}
            className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl leading-snug text-ink/90 italic"
          >
            <span className="qline">
              <span className="split-line">
                Asalamualukum everyone. We started Al-Nasr with one idea —
              </span>
            </span>
            <span className="qline">
              <span className="split-line">
                students in Chakdara should practice English out loud,
              </span>
            </span>
            <span className="qline">
              <span className="split-line">
                not memorize it in silence. That belief still runs the academy.
              </span>
            </span>
          </blockquote>

          <div
            ref={bodyRef}
            className="mt-8 space-y-5 text-slate text-base md:text-lg leading-relaxed max-w-2xl"
          >
            <p>
              Al-Nasr English Academy was founded by Nasrullah in Chakdara,
              Tehsil Malakand, Khyber Pakhtunkhwa. What began as small,
              conversation-first English classes has grown into a full
              language-and-career coaching center — but the founding rule has
              never changed: every student speaks, every session.
            </p>
            <p>
              Today the academy runs general Spoken English, IELTS and PTE
              preparation, separate female-only batches, online classes, and a
              signature <span className="text-ink font-semibold">2-Week
              Interview &amp; Presentation Course</span> that has become the
              seed of our wider Career Build-Up pillar. Students film their
              first presentations and review them together — practice, not
              performance.
            </p>
            <p>
              We are not a franchise or a national chain. We are a small-town
              academy competing with national platforms by being more honest,
              more personal, and more local — and our students sit for real
              exams, real interviews, and real conversations because of it.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            {/* Real channel avatar */}
            <div className="w-12 h-12 rounded-full overflow-hidden bg-ink/10 shrink-0 ring-2 ring-gold/40">
              <img
                src={AVATAR}
                alt="Nasrullah — Al-Nasr English Academy founder"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="font-display text-ink text-xl">Nasrullah</div>
            <div className="h-px flex-1 max-w-[60px] bg-gold" />
            <div className="font-mono-num text-[11px] tracking-[0.2em] uppercase text-slate">
              Founder &amp; Lead Instructor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
