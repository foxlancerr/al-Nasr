"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Program = {
  index: string;
  name: string;
  tagline: string;
  description: string;
  items: string[];
  accent: "gold" | "ink" | "flag";
};

const PROGRAMS: Program[] = [
  {
    index: "01",
    name: "English Language",
    tagline: "Spoken · IELTS · PTE",
    description:
      "The core of Al-Nasr. Daily speaking practice, exam-band IELTS/PTE tracks, separate female-only batches, and online classes for students who cannot reach Chakdara in person.",
    items: [
      "General Spoken English",
      "IELTS Preparation",
      "PTE Preparation",
      "Female-Only Batches",
      "Online Classes",
    ],
    accent: "gold",
  },
  {
    index: "02",
    name: "Digital Marketing",
    tagline: "New · Launching",
    description:
      "A newly launched track under the Al-Nasr umbrella. Hands-on social media marketing, SEO basics, content creation, paid ads, and freelancing platform onboarding — taught in English so you sharpen two skills at once.",
    items: [
      "Social Media Marketing",
      "SEO Basics",
      "Content Creation",
      "Running Paid Ads",
      "Freelancing Platforms",
    ],
    accent: "ink",
  },
  {
    index: "03",
    name: "Career Build-Up",
    tagline: "CV · Interview · Presentation",
    description:
      "Built on our real, existing 2-Week Interview & Presentation Course — expanded into a full career track: CV writing, mock interviews, LinkedIn and professional profile building, and workplace English.",
    items: [
      "CV & Resume Writing",
      "Mock Interviews",
      "Presentation Skills",
      "LinkedIn Building",
      "Workplace English",
    ],
    accent: "flag",
  },
];

const accentClasses: Record<
  Program["accent"],
  { text: string; bg: string; border: string; ring: string }
> = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    border: "border-gold/40",
    ring: "group-hover:bg-gold/10",
  },
  ink: {
    text: "text-ink",
    bg: "bg-ink",
    border: "border-ink/40",
    ring: "group-hover:bg-ink/10",
  },
  flag: {
    text: "text-flag",
    bg: "bg-flag",
    border: "border-flag/40",
    ring: "group-hover:bg-flag/10",
  },
};

export default function Programs() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(heading.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: heading.current, start: "top 85%" },
      });

      const cards = root.current!.querySelectorAll(".program-card");
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Tilt hover handler
  const handleMove = (e: React.MouseEvent, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: dx * 4,
      rotateX: -dy * 4,
      y: -8,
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
      id="programs"
      className="bg-paper text-ink py-24 md:py-36 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={heading} className="flex flex-col gap-4 mb-14 md:mb-20">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Three Pillars
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
            Our Programs.
          </h2>
          <div className="h-px w-24 bg-gold mt-2" />
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          style={{ perspective: "1000px" }}
        >
          {PROGRAMS.map((p) => {
            const a = accentClasses[p.accent];
            return (
              <article
                key={p.index}
                className="program-card group relative bg-white border border-ink/10 rounded-lg p-8 md:p-10 transition-colors duration-300 will-change-transform"
                onMouseMove={(e) => handleMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleLeave(e.currentTarget)}
              >
                {/* Number */}
                <div
                  className={`font-mono-num text-sm tracking-[0.2em] ${a.text}`}
                >
                  {p.index}
                </div>

                {/* Icon — abstract seal-dot */}
                <div
                  className={`mt-6 w-12 h-12 rounded-full border ${a.border} ${a.ring} flex items-center justify-center transition-colors duration-300`}
                >
                  <span className={`w-3 h-3 rounded-full ${a.bg}`} />
                </div>

                <h3 className="mt-6 font-display text-3xl md:text-4xl font-semibold leading-tight">
                  {p.name}
                </h3>
                <div className={`mt-1 font-mono-num text-xs tracking-[0.2em] uppercase ${a.text}`}>
                  {p.tagline}
                </div>

                <p className="mt-5 text-slate text-base leading-relaxed">
                  {p.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {p.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-3 text-sm text-ink/80"
                    >
                      <span className={`text-xs ${a.text}`}>✦</span>
                      {it}
                    </li>
                  ))}
                </ul>

                <a
                  href="#admissions"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("admissions");
                    if (el) {
                      const top =
                        el.getBoundingClientRect().top + window.scrollY - 64;
                      window.scrollTo({ top, behavior: "smooth" });
                    }
                  }}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-gold transition-colors duration-300"
                >
                  Explore
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
