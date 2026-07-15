"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATS = [
  { value: 5, suffix: "+", label: "Years Active" },
  { value: 800, suffix: "+", label: "Students Coached" },
  { value: 30, suffix: "+", label: "Batches Run" },
  { value: 2, suffix: "", label: "Week Interview Course" },
];

export default function Stats() {
  const root = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const nums = numbersRef.current!.querySelectorAll<HTMLElement>("[data-num]");

      if (prefersReduced) {
        nums.forEach((n) => {
          n.innerText = n.dataset.value!;
        });
        return;
      }

      nums.forEach((n) => {
        const end = parseFloat(n.dataset.value!);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.3,
          ease: "power1.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
          onUpdate: () => {
            n.innerText = Math.round(obj.v).toString();
          },
        });
      });

      // Gold rule draw — these live inside the stats grid, not rulesRef
      const rules = root.current!.querySelectorAll<HTMLElement>(".gold-rule");
      gsap.from(rules, {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1,
        stagger: 0.15,
        ease: "power1.inOut",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="bg-paper text-ink py-24 md:py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-start mb-12 md:mb-16">
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Verified Numbers
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold tracking-tight">
            What we&rsquo;ve done so far.
          </h2>
        </div>

        <div
          ref={numbersRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0 gap-x-6"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <div className="flex items-baseline">
                <span
                  className="font-mono-num text-6xl md:text-7xl lg:text-8xl font-bold text-ink tabular-nums leading-none"
                  data-num
                  data-value={s.value}
                >
                  0
                </span>
                <span className="font-mono-num text-3xl md:text-4xl font-bold text-gold ml-1">
                  {s.suffix}
                </span>
              </div>
              <div className="mt-4">
                <span className="gold-rule block h-px w-16 bg-gold" />
              </div>
              <span className="mt-3 text-slate text-sm md:text-base">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden" />
    </section>
  );
}
