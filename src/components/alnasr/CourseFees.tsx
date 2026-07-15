"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import StampSeal from "./StampSeal";
import { CHANNEL } from "@/lib/alnasr/assets";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Course = {
  name: string;
  tagline: string;
  duration: string;
  fee: string;
  unit: string;
  features: string[];
  popular?: boolean;
  accent: "gold" | "ink" | "flag";
};

const COURSES: Course[] = [
  {
    name: "Basic English",
    tagline: "Foundation",
    duration: "3 months",
    fee: "3,000",
    unit: "PKR / month",
    features: [
      "Grammar foundations",
      "Vocabulary building",
      "Reading & writing drills",
      "2-hour daily class",
      "Mixed batch",
    ],
    accent: "ink",
  },
  {
    name: "Spoken English",
    tagline: "Most Popular",
    duration: "3 months",
    fee: "4,000",
    unit: "PKR / month",
    features: [
      "Conversation-first method",
      "Daily speaking practice",
      "Presentation drills",
      "Female-only batch available",
      "Online option available",
      "2-hour daily class",
    ],
    popular: true,
    accent: "gold",
  },
  {
    name: "IELTS Preparation",
    tagline: "Exam Track",
    duration: "2 months",
    fee: "6,000",
    unit: "PKR / month",
    features: [
      "All 4 sections (R/W/L/S)",
      "Banded mock exams",
      "One-on-one speaking review",
      "Past-paper practice",
      "Mixed batch",
    ],
    accent: "flag",
  },
  {
    name: "PTE Preparation",
    tagline: "Exam Track",
    duration: "2 months",
    fee: "6,000",
    unit: "PKR / month",
    features: [
      "Speaking-section format",
      "AI-style scoring practice",
      "Timed mock tests",
      "Writing templates",
      "Mixed batch",
    ],
    accent: "flag",
  },
  {
    name: "Grammar Foundation",
    tagline: "Short Course",
    duration: "2 months",
    fee: "2,500",
    unit: "PKR / month",
    features: [
      "Tense system mastery",
      "Sentence structure",
      "Common error correction",
      "Writing drills",
      "Mixed batch",
    ],
    accent: "ink",
  },
  {
    name: "2-Week Interview Course",
    tagline: "Career Build-Up",
    duration: "2 weeks",
    fee: "5,000",
    unit: "PKR one-time",
    features: [
      "Filmed presentations",
      "Group review & rebuild",
      "Mock interview drills",
      "CV & LinkedIn basics",
      "Online & in-person",
    ],
    accent: "gold",
  },
];

const accentClasses: Record<
  Course["accent"],
  { text: string; bg: string; border: string; ring: string; chipBg: string }
> = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    border: "border-gold/40",
    ring: "group-hover:bg-gold/10",
    chipBg: "bg-gold/15 text-gold",
  },
  ink: {
    text: "text-ink",
    bg: "bg-ink",
    border: "border-ink/40",
    ring: "group-hover:bg-ink/10",
    chipBg: "bg-ink/10 text-ink",
  },
  flag: {
    text: "text-flag",
    bg: "bg-flag",
    border: "border-flag/40",
    ring: "group-hover:bg-flag/10",
    chipBg: "bg-flag/15 text-flag",
  },
};

export default function CourseFees() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Split-text heading
      const splitWords = (el: HTMLElement) => {
        const words = el.innerText.trim().split(/\s+/);
        el.innerHTML = words
          .map(
            (w) =>
              `<span class="split-word"><span>${w}&nbsp;</span></span>`
          )
          .join("");
        return el.querySelectorAll(".split-word > span");
      };
      const headingEl = heading.current?.querySelector("[data-split]") as HTMLElement | null;
      if (headingEl && !prefersReduced) {
        const words = splitWords(headingEl);
        gsap.from(words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: heading.current, start: "top 80%" },
        });
      }

      // Intro bits
      const introBits = heading.current?.querySelectorAll(".intro-bit");
      if (introBits && !prefersReduced) {
        gsap.from(introBits, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: heading.current, start: "top 80%" },
        });
      }

      // Card stagger reveal
      const cards = root.current?.querySelectorAll(".fee-card");
      if (cards && !prefersReduced) {
        gsap.from(cards, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current?.querySelector(".fees-grid"), start: "top 78%" },
        });
      }

      // Subtle parallax on background seal
      const bgSeal = root.current?.querySelector(".bg-seal");
      if (bgSeal && !prefersReduced) {
        gsap.to(bgSeal, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Tilt hover handler (restrained version of Programs tilt)
  const handleMove = (e: React.MouseEvent, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: dx * 3,
      rotateX: -dy * 3,
      y: -6,
      duration: 0.4,
      ease: "power2.out",
    });
  };
  const handleLeave = (el: HTMLElement) => {
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
  };

  return (
    <section
      ref={root}
      id="fees"
      className="relative bg-paper text-ink py-24 md:py-36 px-6 md:px-10 overflow-hidden"
    >
      {/* Parallax background seal */}
      <div
        className="bg-seal absolute -left-24 top-1/3 w-[420px] h-[420px] text-ink/[0.04] pointer-events-none"
        aria-hidden
      >
        <StampSeal />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={heading} className="flex flex-col gap-4 mb-12 md:mb-16">
          <span className="intro-bit font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Course Fees · Transparent
          </span>
          <h2
            data-split
            className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight"
          >
            Pricing, in the open.
          </h2>
          <div className="intro-bit h-px w-24 bg-gold mt-2" />
          <p className="intro-bit max-w-2xl text-slate text-base md:text-lg leading-relaxed mt-3">
            No hidden charges, no surprise material fees. Pick the course that
            fits your goal — foundation, fluency, exam, or career. All fees are
            monthly unless noted. Confirm current rates and seat availability
            on WhatsApp before enrolling.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="fees-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          style={{ perspective: "1200px" }}
        >
          {COURSES.map((c) => {
            const a = accentClasses[c.accent];
            return (
              <article
                key={c.name}
                className={`fee-card group relative bg-white rounded-lg p-7 md:p-8 will-change-transform transition-colors duration-300 ${
                  c.popular
                    ? "border-2 border-gold shadow-[0_24px_60px_-30px_rgba(212,160,23,0.4)]"
                    : "border border-ink/10 hover:border-gold/40"
                }`}
                onMouseMove={(e) => handleMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleLeave(e.currentTarget)}
              >
                {/* Popular badge */}
                {c.popular && (
                  <div className="absolute -top-3 left-7 flex items-center gap-1.5 bg-gold text-ink font-mono-num text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full font-bold">
                    <span className="w-3 h-3">
                      <StampSeal variant="outline" />
                    </span>
                    Most Popular
                  </div>
                )}

                {/* Tagline chip */}
                <div className={`inline-block font-mono-num text-[10px] tracking-[0.25em] uppercase px-2.5 py-1 rounded ${a.chipBg} mb-5`}>
                  {c.tagline}
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight">
                  {c.name}
                </h3>

                {/* Duration */}
                <div className={`mt-2 font-mono-num text-xs tracking-[0.2em] uppercase ${a.text}`}>
                  {c.duration}
                </div>

                {/* Fee */}
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-mono-num text-4xl md:text-5xl font-bold text-ink tabular-nums">
                    {c.fee}
                  </span>
                  <span className="font-mono-num text-xs tracking-[0.15em] uppercase text-slate">
                    {c.unit}
                  </span>
                </div>

                {/* Divider */}
                <div className="mt-6 h-px w-full bg-ink/10" />

                {/* Features */}
                <ul className="mt-6 space-y-2.5">
                  {c.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-ink/80"
                    >
                      <span className={`mt-0.5 ${a.text} text-xs`}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <MagneticButton
                  href={CHANNEL.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  pull={8}
                  as="a"
                  className={`mt-8 inline-flex items-center justify-center gap-2 w-full font-semibold text-sm px-5 py-3 rounded-full transition-colors ${
                    c.popular
                      ? "bg-gold text-ink hover:bg-gold/90"
                      : "border border-ink/30 text-ink hover:border-gold hover:text-gold"
                  }`}
                >
                  Enroll on WhatsApp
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
                </MagneticButton>
              </article>
            );
          })}
        </div>

        {/* Honest note */}
        <div className="mt-12 md:mt-14 p-6 md:p-8 bg-ink/[0.03] border border-ink/10 rounded-lg">
          <div className="flex items-start gap-4">
            <span className="shrink-0 w-8 h-8 text-gold">
              <StampSeal />
            </span>
            <div>
              <h4 className="font-display text-lg font-semibold mb-2">
                A note on fees.
              </h4>
              <p className="text-slate text-sm md:text-base leading-relaxed">
                The fees above are indicative monthly rates for planning
                purposes. Exact current fees, installment options, discounts for
                female batches, and online-class rates are confirmed directly
                with the academy on WhatsApp. We do not collect payments online
                — all enrollment happens person-to-person, the way the academy
                has always operated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
