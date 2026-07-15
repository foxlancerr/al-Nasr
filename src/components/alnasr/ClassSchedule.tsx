"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Slot = {
  program: string;
  batch: "Male" | "Female" | "Online" | "Mixed";
  duration: string;
};

type Schedule = {
  time: string;
  label: string;
  days: { mon: Slot | null; tue: Slot | null; wed: Slot | null; thu: Slot | null; fri: Slot | null; sat: Slot | null };
};

const SCHEDULE: Schedule[] = [
  {
    time: "08:00 — 10:00",
    label: "Morning",
    days: {
      mon: { program: "Spoken English", batch: "Male", duration: "2h" },
      tue: { program: "Spoken English", batch: "Male", duration: "2h" },
      wed: { program: "Spoken English", batch: "Male", duration: "2h" },
      thu: { program: "Spoken English", batch: "Male", duration: "2h" },
      fri: null,
      sat: { program: "Grammar Drill", batch: "Mixed", duration: "2h" },
    },
  },
  {
    time: "10:30 — 12:30",
    label: "Late Morning",
    days: {
      mon: { program: "Female Batch", batch: "Female", duration: "2h" },
      tue: { program: "Female Batch", batch: "Female", duration: "2h" },
      wed: { program: "Female Batch", batch: "Female", duration: "2h" },
      thu: { program: "Female Batch", batch: "Female", duration: "2h" },
      fri: null,
      sat: { program: "Speaking Practice", batch: "Mixed", duration: "2h" },
    },
  },
  {
    time: "14:00 — 16:00",
    label: "Afternoon",
    days: {
      mon: { program: "IELTS Prep", batch: "Mixed", duration: "2h" },
      tue: { program: "IELTS Prep", batch: "Mixed", duration: "2h" },
      wed: { program: "PTE Prep", batch: "Mixed", duration: "2h" },
      thu: { program: "IELTS Prep", batch: "Mixed", duration: "2h" },
      fri: null,
      sat: { program: "Mock Exam", batch: "Mixed", duration: "2h" },
    },
  },
  {
    time: "17:00 — 19:00",
    label: "Evening",
    days: {
      mon: { program: "Online Class", batch: "Online", duration: "2h" },
      tue: { program: "Online Class", batch: "Online", duration: "2h" },
      wed: { program: "Career Build-Up", batch: "Mixed", duration: "2h" },
      thu: { program: "Online Class", batch: "Online", duration: "2h" },
      fri: null,
      sat: { program: "Presentation Day", batch: "Mixed", duration: "2h" },
    },
  },
  {
    time: "19:30 — 21:00",
    label: "Night",
    days: {
      mon: { program: "Spoken English", batch: "Male", duration: "1.5h" },
      tue: { program: "IELTS Prep", batch: "Mixed", duration: "1.5h" },
      wed: { program: "Spoken English", batch: "Male", duration: "1.5h" },
      thu: { program: "PTE Prep", batch: "Mixed", duration: "1.5h" },
      fri: null,
      sat: null,
    },
  },
];

const DAYS = [
  { key: "mon", short: "Mon", full: "Monday" },
  { key: "tue", short: "Tue", full: "Tuesday" },
  { key: "wed", short: "Wed", full: "Wednesday" },
  { key: "thu", short: "Thu", full: "Thursday" },
  { key: "fri", short: "Fri", full: "Friday" },
  { key: "sat", short: "Sat", full: "Saturday" },
] as const;

const batchColor: Record<Slot["batch"], string> = {
  Male: "border-l-gold",
  Female: "border-l-flag",
  Online: "border-l-ink",
  Mixed: "border-l-gold/60",
};

const batchChip: Record<Slot["batch"], string> = {
  Male: "bg-gold/15 text-gold",
  Female: "bg-flag/15 text-flag",
  Online: "bg-ink/10 text-ink",
  Mixed: "bg-gold/10 text-ink/70",
};

export default function ClassSchedule() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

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

      // Heading rule + intro stagger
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

      // Table rows stagger in
      const rows = root.current?.querySelectorAll(".schedule-row");
      if (rows && !prefersReduced) {
        gsap.from(rows, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current?.querySelector(".schedule-table"), start: "top 80%" },
        });
      }

      // Day headers slide-in
      const dayHeads = root.current?.querySelectorAll(".day-head");
      if (dayHeads && !prefersReduced) {
        gsap.from(dayHeads, {
          y: -16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current?.querySelector(".schedule-table"), start: "top 85%" },
        });
      }

      // Legend fade
      const legend = root.current?.querySelectorAll(".legend-item");
      if (legend && !prefersReduced) {
        gsap.from(legend, {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current?.querySelector(".legend"), start: "top 90%" },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="schedule"
      className="relative bg-ink text-paper py-24 md:py-36 px-6 md:px-10 overflow-hidden"
    >
      {/* Subtle parallax gold rule top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div ref={heading} className="flex flex-col gap-4 mb-12 md:mb-16">
          <span className="intro-bit font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Weekly Timetable
          </span>
          <h2
            data-split
            className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight text-paper"
          >
            Class Schedule.
          </h2>
          <div className="intro-bit h-px w-24 bg-gold mt-2" />
          <p className="intro-bit max-w-2xl text-paper/70 text-base md:text-lg leading-relaxed mt-3">
            Six days a week, five time slots, four batch types. Friday is off
            for prayers. Hover any cell to highlight — tap on mobile to expand.
            All times are PKT. Confirm exact batch availability on WhatsApp
            before showing up.
          </p>
        </div>

        {/* Desktop / tablet timetable grid */}
        <div className="schedule-table hidden md:block overflow-x-auto">
          <div className="min-w-[820px]">
            {/* Header row */}
            <div className="grid grid-cols-[140px_repeat(6,1fr)] gap-2 mb-3">
              <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-paper/50 flex items-end pb-2">
                Time
              </div>
              {DAYS.map((d) => (
                <div
                  key={d.key}
                  className="day-head font-mono-num text-[10px] tracking-[0.25em] uppercase text-paper/70 text-center pb-2 border-b border-paper/15"
                >
                  {d.short}
                </div>
              ))}
            </div>

            {/* Time slot rows */}
            {SCHEDULE.map((slot, ri) => (
              <div
                key={slot.time}
                className="schedule-row grid grid-cols-[140px_repeat(6,1fr)] gap-2 mb-2 items-stretch"
              >
                <div className="flex flex-col justify-center py-3 pr-2">
                  <div className="font-mono-num text-xs md:text-sm text-gold">
                    {slot.time}
                  </div>
                  <div className="font-mono-num text-[10px] tracking-[0.25em] uppercase text-paper/50 mt-0.5">
                    {slot.label}
                  </div>
                </div>
                {DAYS.map((d) => {
                  const cell = slot.days[d.key];
                  const cellKey = `${ri}-${d.key}`;
                  if (!cell) {
                    return (
                      <div
                        key={d.key}
                        className="rounded-md border border-paper/8 bg-paper/[0.02] flex items-center justify-center text-paper/30 text-xs"
                      >
                        —
                      </div>
                    );
                  }
                  return (
                    <div
                      key={d.key}
                      onMouseEnter={() => setHovered(cellKey)}
                      onMouseLeave={() => setHovered(null)}
                      className={`relative rounded-md border-l-2 ${batchColor[cell.batch]} bg-paper/[0.04] hover:bg-paper/[0.09] px-3 py-3 cursor-default transition-all duration-300 ${
                        hovered === cellKey ? "ring-1 ring-gold/40 scale-[1.03] z-10" : ""
                      }`}
                    >
                      <div className="font-display text-sm font-semibold leading-tight text-paper">
                        {cell.program}
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className={`inline-block text-[9px] font-mono-num tracking-[0.15em] uppercase px-1.5 py-0.5 rounded ${batchChip[cell.batch]}`}>
                          {cell.batch}
                        </span>
                        <span className="font-mono-num text-[10px] text-paper/50">
                          {cell.duration}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile — list view */}
        <div className="md:hidden space-y-6">
          {SCHEDULE.map((slot, ri) => (
            <div key={slot.time} className="schedule-row">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-mono-num text-sm text-gold">{slot.time}</span>
                <span className="font-mono-num text-[10px] tracking-[0.25em] uppercase text-paper/50">
                  {slot.label}
                </span>
              </div>
              <div className="space-y-2">
                {DAYS.map((d) => {
                  const cell = slot.days[d.key];
                  if (!cell) return null;
                  return (
                    <div
                      key={d.key}
                      className={`rounded-md border-l-2 ${batchColor[cell.batch]} bg-paper/[0.04] px-3 py-2.5`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-display text-sm font-semibold text-paper">
                            {cell.program}
                          </div>
                          <div className="font-mono-num text-[10px] tracking-[0.2em] uppercase text-paper/50 mt-0.5">
                            {d.full}
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`inline-block text-[9px] font-mono-num tracking-[0.15em] uppercase px-1.5 py-0.5 rounded ${batchChip[cell.batch]}`}>
                            {cell.batch}
                          </span>
                          <span className="font-mono-num text-[10px] text-paper/50">
                            {cell.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="legend mt-12 md:mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 pt-8 border-t border-paper/15">
          <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-paper/50">
            Batch Legend
          </span>
          {([
            { label: "Male Batch", cls: batchChip.Male, dot: "bg-gold" },
            { label: "Female Batch", cls: batchChip.Female, dot: "bg-flag" },
            { label: "Online Class", cls: batchChip.Online, dot: "bg-ink/60" },
            { label: "Mixed Batch", cls: batchChip.Mixed, dot: "bg-gold/50" },
          ] as const).map((l) => (
            <div key={l.label} className="legend-item flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${l.dot}`} />
              <span className="text-sm text-paper/80">{l.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-paper/50 italic max-w-2xl">
          Schedule is indicative and shifts by season &amp; enrollment. Friday
          is reserved for prayers. Online batches run on the same time slots —
          confirm the link and batch availability on WhatsApp before joining.
        </p>
      </div>
    </section>
  );
}
