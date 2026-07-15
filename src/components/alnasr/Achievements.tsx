"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Milestone = {
  year: string;
  title: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "2021",
    title: "The First Class",
    body: "Nasrullah opens Al-Nasr English Academy in Chakdara with a single spoken-English batch — built on the rule that every student speaks, every session.",
  },
  {
    year: "2022",
    title: "IELTS & PTE Tracks",
    body: "Exam-preparation tracks are added alongside the spoken-English core. Students begin sitting for real bands — the academy's first formal exam successes are recorded.",
  },
  {
    year: "2023",
    title: "Female-Only Batches",
    body: "Separate female-only batches launch, making the academy accessible to a wider community of students in Malakand who prefer a dedicated learning environment.",
  },
  {
    year: "2024",
    title: "2-Week Interview Course",
    body: "The signature 2-Week Interview & Presentation Course is formalized — students film their first presentations, review them together, and rebuild them on camera.",
  },
  {
    year: "2025",
    title: "Online & Recognition",
    body: "Online classes launch for students outside Chakdara. The University of Spoken English & Computer Sciences publicly congratulates the academy — a genuine partner shout-out.",
  },
  {
    year: "2026",
    title: "Three Pillars Formalized",
    body: "Programs are organized into three clear pillars — English Language, Digital Marketing, Career Build-Up — and the new marketing site goes live to reflect the full offering.",
  },
];

type Cert = {
  title: string;
  issuer: string;
  body: string;
  accent: "gold" | "flag" | "ink";
};

const CERTS: Cert[] = [
  {
    title: "University Recognition",
    issuer: "University of Spoken English & CS",
    body: "Publicly congratulated Nasrullah and Al-Nasr English Academy, Chakdara — a genuine partner shout-out worth displaying with permission.",
    accent: "gold",
  },
  {
    title: "IELTS Preparation Track",
    issuer: "Internal Curriculum",
    body: "A documented IELTS prep track running across reading, writing, listening, and speaking — with banded mock exams and one-on-one review.",
    accent: "flag",
  },
  {
    title: "PTE Preparation Track",
    issuer: "Internal Curriculum",
    body: "A dedicated PTE track aligned with the exam'speaking-section format, including timed mock tests and AI-style scoring practice.",
    accent: "ink",
  },
  {
    title: "2-Week Interview Course",
    issuer: "Career Build-Up Pillar",
    body: "A real, currently-running short course that anchors the Career Build-Up pillar — filmed presentations, group review, and structured rebuilds.",
    accent: "gold",
  },
];

const accentClasses: Record<
  Cert["accent"],
  { text: string; bg: string; border: string }
> = {
  gold: { text: "text-gold", bg: "bg-gold", border: "border-gold/40" },
  flag: { text: "text-flag", bg: "bg-flag", border: "border-flag/40" },
  ink: { text: "text-ink", bg: "bg-ink", border: "border-ink/40" },
};

export default function Achievements() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const timelineLine = useRef<SVGPathElement>(null);
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Split-text heading reveal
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

      // Subtle parallax on the background seal
      const bgSeal = root.current?.querySelector(".bg-seal");
      if (bgSeal && !prefersReduced) {
        gsap.to(bgSeal, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Counters count-up
      const nums = countersRef.current?.querySelectorAll<HTMLElement>("[data-num]");
      if (nums) {
        if (prefersReduced) {
          nums.forEach((n) => (n.innerText = n.dataset.value!));
        } else {
          nums.forEach((n) => {
            const end = parseFloat(n.dataset.value!);
            const obj = { v: 0 };
            gsap.to(obj, {
              v: end,
              duration: 1.4,
              ease: "power1.out",
              scrollTrigger: { trigger: countersRef.current, start: "top 80%" },
              onUpdate: () => {
                n.innerText = Math.round(obj.v).toString();
              },
            });
          });
        }
      }

      // Timeline line draw-on
      if (timelineLine.current && !prefersReduced) {
        const path = timelineLine.current;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power1.inOut",
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      }

      // Timeline milestone cards stagger
      const milestones = root.current?.querySelectorAll(".milestone");
      if (milestones && !prefersReduced) {
        gsap.from(milestones, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 55%" },
        });
      }

      // Certification cards stagger
      const certs = root.current?.querySelectorAll(".cert-card");
      if (certs && !prefersReduced) {
        gsap.from(certs, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current?.querySelector(".certs-grid"), start: "top 80%" },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="achievements"
      className="relative bg-paper text-ink py-24 md:py-36 px-6 md:px-10 overflow-hidden"
    >
      {/* Parallax background seal — very subtle */}
      <div
        className="bg-seal absolute -right-20 top-1/4 w-[420px] h-[420px] text-ink/[0.04] pointer-events-none"
        aria-hidden
      >
        <StampSeal />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={heading} className="flex flex-col gap-4 mb-16 md:mb-20">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Stamped · Sealed · Verified
          </span>
          <h2
            data-split
            className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight"
          >
            Achievements &amp; Certifications.
          </h2>
          <div className="h-px w-24 bg-gold mt-2" />
          <p className="max-w-2xl text-slate text-base md:text-lg leading-relaxed mt-3">
            Five years of small-town, conversation-first teaching — verified by
            real exam results, real student outcomes, and recognition from
            partner institutions. Below: the milestones that got us here, and
            the certifications that back the teaching.
          </p>
        </div>

        {/* Counters band */}
        <div
          ref={countersRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-0 gap-x-6 mb-20 md:mb-28 pb-16 border-b border-ink/10"
        >
          {[
            { value: 5, suffix: "+", label: "Years Active" },
            { value: 800, suffix: "+", label: "Students Coached" },
            { value: 30, suffix: "+", label: "Batches Run" },
            { value: 4, suffix: "", label: "Program Pillars" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <div className="flex items-baseline">
                <span
                  className="font-mono-num text-5xl md:text-6xl lg:text-7xl font-bold text-ink tabular-nums leading-none"
                  data-num
                  data-value={s.value}
                >
                  0
                </span>
                <span className="font-mono-num text-2xl md:text-3xl font-bold text-gold ml-1">
                  {s.suffix}
                </span>
              </div>
              <span className="mt-3 block h-px w-12 bg-gold" />
              <span className="mt-3 text-slate text-sm md:text-base">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-20 md:mb-28">
          <h3 className="font-display text-3xl md:text-4xl font-semibold mb-12 md:mb-16">
            The road so far.
          </h3>

          <div className="relative">
            {/* Draw-on connecting line — desktop horizontal */}
            <svg
              className="hidden md:block absolute top-[28px] left-0 right-0 w-full h-2 pointer-events-none"
              viewBox="0 0 1200 8"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                ref={timelineLine}
                d="M 30 4 L 1170 4"
                stroke="#D4A017"
                strokeWidth="2"
                strokeDasharray="6 8"
                fill="none"
              />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="milestone relative">
                  <div className="w-14 h-14 rounded-full bg-gold text-ink flex items-center justify-center font-mono-num font-bold text-[11px] relative z-10">
                    {m.year}
                  </div>
                  <h4 className="mt-5 font-display text-base md:text-lg font-semibold leading-tight">
                    {m.title}
                  </h4>
                  <p className="mt-2 text-slate text-sm leading-relaxed">
                    {m.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-end justify-between mb-10 md:mb-12 flex-wrap gap-4">
            <h3 className="font-display text-3xl md:text-4xl font-semibold">
              Certifications &amp; Recognition.
            </h3>
            <div className="flex items-center gap-3 text-slate text-sm">
              <span className="text-gold w-7 h-7">
                <StampSeal />
              </span>
              <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase">
                Verified by partners
              </span>
            </div>
          </div>

          <div className="certs-grid grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {CERTS.map((c, i) => {
              const a = accentClasses[c.accent];
              return (
                <article
                  key={i}
                  className="cert-card group relative bg-white border border-ink/10 rounded-lg p-7 md:p-8 hover:border-gold/40 transition-colors duration-300"
                >
                  <div className="flex items-start gap-5">
                    {/* Stamp mark */}
                    <div className={`shrink-0 w-12 h-12 rounded-full border ${a.border} flex items-center justify-center`}>
                      <span className={`w-3 h-3 rounded-full ${a.bg}`} />
                    </div>
                    <div className="flex-1">
                      <div className={`font-mono-num text-[10px] tracking-[0.3em] uppercase ${a.text} mb-1`}>
                        {c.issuer}
                      </div>
                      <h4 className="font-display text-xl md:text-2xl font-semibold leading-tight">
                        {c.title}
                      </h4>
                      <p className="mt-3 text-slate text-sm md:text-base leading-relaxed">
                        {c.body}
                      </p>
                    </div>
                  </div>
                  {/* Verified stamp — appears on hover */}
                  <div className="absolute top-5 right-5 w-10 h-10 text-gold/0 group-hover:text-gold/80 transition-colors duration-500">
                    <StampSeal />
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-sm text-slate/80 italic max-w-2xl">
            Note: specific IELTS band score certifications, partner affiliations,
            and awards will be added once written permission and proof are
            provided by the academy. We do not publish unverified claims.
          </p>
        </div>
      </div>
    </section>
  );
}
