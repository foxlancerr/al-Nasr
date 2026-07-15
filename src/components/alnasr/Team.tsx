"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Member = {
  name: string;
  role: string;
  subject: string;
  img: string;
  founder?: boolean;
};

const TEAM: Member[] = [
  {
    name: "Nasrullah",
    role: "Founder · Lead Instructor",
    subject: "Spoken English · Presentation",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=900&auto=format&fit=crop",
    founder: true,
  },
  {
    name: "Instructor",
    role: "IELTS Instructor",
    subject: "IELTS · PTE · Exam Prep",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Instructor",
    role: "Digital Marketing Lead",
    subject: "Social · SEO · Freelancing",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Instructor",
    role: "Career Build-Up Coach",
    subject: "CV · Mock Interviews · LinkedIn",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Team() {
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
          <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
            Faces Behind The Academy
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
            Our Team.
          </h2>
          <div className="h-px w-24 bg-gold mt-2" />
          <p className="max-w-2xl text-slate text-base md:text-lg leading-relaxed mt-4">
            Beyond the founder, exact instructor names, subjects, and
            qualifications will be confirmed and published with each person's
            explicit consent. Cards below are placeholders ready to be swapped
            for real bios and photos.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {TEAM.map((m, i) => (
            <article
              key={i}
              className="team-card group bg-white border border-ink/10 rounded-lg overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/10">
                <div
                  className="absolute inset-0 transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${m.img}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  aria-hidden
                />
                {m.founder && (
                  <span className="absolute top-4 left-4 font-mono-num text-[9px] tracking-[0.3em] uppercase bg-gold text-ink px-2.5 py-1 rounded">
                    Founder
                  </span>
                )}
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-display text-lg md:text-xl font-semibold leading-tight">
                  {m.name}
                </h3>
                <div className="mt-1 font-mono-num text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-gold">
                  {m.role}
                </div>
                <div className="mt-3 text-sm text-slate">{m.subject}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
