"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    n: "01",
    title: "Message on WhatsApp",
    body: "Reach out via our WhatsApp community — admissions are open and someone from the academy will respond.",
  },
  {
    n: "02",
    title: "Pick Program & Batch",
    body: "Choose your track (Spoken English, IELTS, PTE, Digital Marketing, Career Build-Up) and batch (in-person, online, female-only).",
  },
  {
    n: "03",
    title: "Attend a Trial Class",
    body: "Sit in on a real session, meet the instructor, and decide if the academy's pace and style fit you.",
  },
  {
    n: "04",
    title: "Enroll",
    body: "Confirm your seat, batch timing, and fee structure — and you're in. Practice starts the very next class.",
  },
];

export default function Admissions() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const lineDesktop = useRef<SVGPathElement>(null);
  const lineMobile = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.from(heading.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: heading.current, start: "top 85%" },
      });

      // Steps reveal in sequence
      const cards = root.current!.querySelectorAll(".step-card");
      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      // Draw-on line — desktop
      const drawLine = (path: SVGPathElement | null) => {
        if (!path) return;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: "power1.inOut",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
      };
      drawLine(lineDesktop.current);
      drawLine(lineMobile.current);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="admissions"
      className="bg-ink text-paper py-24 md:py-36 px-6 md:px-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={heading} className="flex flex-col gap-4 mb-14 md:mb-20">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Admissions Open
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight text-paper">
            How to enroll.
          </h2>
          <div className="h-px w-24 bg-gold mt-2" />
        </div>

        {/* Desktop — horizontal timeline with dotted draw-on line */}
        <div className="hidden md:block relative">
          {/* SVG line spanning all 4 steps */}
          <svg
            className="absolute top-[60px] left-0 right-0 w-full h-2 pointer-events-none"
            viewBox="0 0 1200 8"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              ref={lineDesktop}
              d="M 60 4 L 1140 4"
              stroke="#D4A017"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
            />
          </svg>

          <div className="grid grid-cols-4 gap-6">
            {STEPS.map((s) => (
              <div key={s.n} className="step-card relative">
                <div className="w-12 h-12 rounded-full bg-gold text-ink flex items-center justify-center font-mono-num font-bold text-sm relative z-10">
                  {s.n}
                </div>
                <h3 className="mt-6 font-display text-xl md:text-2xl font-semibold leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-paper/70 text-sm md:text-base leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="md:hidden relative pl-8">
          <svg
            className="absolute top-2 bottom-2 left-3 w-2 h-auto"
            viewBox="0 0 8 800"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              ref={lineMobile}
              d="M 4 0 L 4 800"
              stroke="#D4A017"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
            />
          </svg>
          <div className="space-y-10">
            {STEPS.map((s) => (
              <div key={s.n} className="step-card relative">
                <div className="w-12 h-12 rounded-full bg-gold text-ink flex items-center justify-center font-mono-num font-bold text-sm absolute -left-8 top-0">
                  {s.n}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold leading-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-paper/70 text-sm leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact numbers + WhatsApp */}
        <div className="mt-16 md:mt-20 flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12 pt-10 border-t border-paper/15">
          <div>
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
              Call / WhatsApp
            </div>
            <a
              href="tel:+923464565223"
              className="font-display text-2xl md:text-3xl text-paper hover:text-gold transition-colors block"
            >
              0346-4565223
            </a>
            <a
              href="tel:+923139671715"
              className="font-display text-xl md:text-2xl text-paper/70 hover:text-gold transition-colors block mt-1"
            >
              0313-9671715
            </a>
          </div>

          <div className="flex-1 hidden md:block" />

          <a
            href="https://chat.whatsapp.com/L91G2feMRMh9ijaGWEsByO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-ink font-semibold text-base px-7 py-3.5 rounded-full hover:bg-gold/90 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="currentColor"
              aria-hidden
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
