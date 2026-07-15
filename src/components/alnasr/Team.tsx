"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEAM, ytWatch } from "@/lib/alnasr/assets";
import { openVideoModal } from "./VideoModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Team() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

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
      if (headingEl) {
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
      if (introBits) {
        gsap.from(introBits, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: heading.current, start: "top 80%" },
        });
      }

      const cards = root.current!.querySelectorAll(".team-card");
      gsap.from(cards, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="team"
      className="bg-paper text-ink py-24 md:py-36 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={heading} className="flex flex-col gap-4 mb-12 md:mb-16">
          <span className="intro-bit font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Faces Behind The Academy
          </span>
          <h2
            data-split
            className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight"
          >
            Our Team.
          </h2>
          <div className="intro-bit h-px w-24 bg-gold mt-2" />
          <p className="intro-bit max-w-2xl text-slate text-base md:text-lg leading-relaxed mt-4">
            Real people, real classroom footage. Every photo below is taken
            from the academy&rsquo;s own YouTube channel &mdash; tap any card to
            watch the actual class. Nasrullah is the confirmed founder; other
            instructor names will be added once the academy confirms roles and
            consent.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {TEAM.map((m, i) => (
            <button
              key={i}
              onClick={() => openVideoModal(m.videoId, `${m.name} — Al-Nasr Classroom`)}
              className="team-card group bg-white border border-ink/10 rounded-lg overflow-hidden text-left cursor-pointer hover:border-gold/40 transition-colors duration-300"
              aria-label={`Watch ${m.name} classroom video`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                {/* Real image from academy's YouTube channel */}
                <div
                  className="absolute inset-0 transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${m.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  aria-hidden
                />
                {/* Dark overlay on hover for play button legibility */}
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-500" />

                {/* Play indicator — appears on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold/90 text-ink flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-500">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" aria-hidden>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {m.founder && (
                  <span className="absolute top-3 left-3 font-mono-num text-[9px] tracking-[0.3em] uppercase bg-gold text-ink px-2.5 py-1 rounded font-bold">
                    Founder
                  </span>
                )}
                {/* "Real" tag to distinguish from stock */}
                <span className="absolute top-3 right-3 font-mono-num text-[8px] tracking-[0.2em] uppercase bg-ink/60 backdrop-blur-sm text-paper px-2 py-1 rounded">
                  Real
                </span>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-display text-lg md:text-xl font-semibold leading-tight">
                  {m.name}
                </h3>
                <div className="mt-1 font-mono-num text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-gold">
                  {m.role}
                </div>
                <div className="mt-3 text-sm text-slate">{m.subject}</div>
                <div className="mt-4 flex items-center gap-2 text-xs text-ink/60 group-hover:text-gold transition-colors">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch classroom clip
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Honest note */}
        <div className="mt-10 md:mt-12 p-5 md:p-6 bg-ink/[0.03] border border-ink/10 rounded-lg">
          <div className="flex items-start gap-4">
            <span className="shrink-0 w-7 h-7 text-gold mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
              </svg>
            </span>
            <p className="text-slate text-sm leading-relaxed">
              <span className="font-semibold text-ink">A note on authenticity:</span>{" "}
              Nasrullah is the confirmed founder &mdash; his photo is the
              academy&rsquo;s official YouTube channel avatar. The other three
              cards use real stills from the academy&rsquo;s own classroom
              videos, labeled by role. Specific instructor names, qualifications,
              and consent for publication will be added directly by the academy.
              No stock photos are used on this page.{" "}
              <a
                href={ytWatch(TEAM[0].videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Visit the YouTube channel &rarr;
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
