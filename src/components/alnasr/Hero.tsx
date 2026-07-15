"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import StampSeal from "./StampSeal";
import { VIDEOS, ytThumb, CHANNEL, ytWatch } from "@/lib/alnasr/assets";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headline1 = useRef<HTMLHeadingElement>(null);
  const headline2 = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const scrollHint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set([bgRef.current, headline1.current, headline2.current, subRef.current, ctaRef.current, sealRef.current], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // 1) Background slow zoom-out settle
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }
      );

      // 2) Seal stamps in
      gsap.fromTo(
        sealRef.current,
        { scale: 1.4, opacity: 0, rotate: -10 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "back.out(1.4)",
          delay: 0.35,
        }
      );

      // 3) Split each headline into words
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

      const h1Words = splitWords(headline1.current!);
      const h2Words = splitWords(headline2.current!);

      const tl = gsap.timeline({ delay: 0.55 });
      tl.from(h1Words, {
        yPercent: 110,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.06,
      })
        .from(
          h2Words,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.06,
          },
          "-=0.3"
        )
        .from(
          subRef.current,
          { y: 24, opacity: 0, duration: 0.7, ease: "power2.out" },
          "-=0.2"
        )
        .from(
          ctaRef.current?.children ?? [],
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.3"
        );

      // 4) Parallax — bg drifts slower than foreground text
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 5) Scroll hint bobbing
      gsap.to(scrollHint.current, {
        y: 8,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(scrollHint.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "10% top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-ink"
    >
      {/* Background = real YouTube thumbnail from academy's channel */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: `url('${ytThumb(VIDEOS.hero, "max")}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }}
        aria-hidden
      />
      {/* Gradient overlay — bottom-to-top dark for text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40"
        aria-hidden
      />

      {/* Top-left seal badge */}
      <div className="absolute top-28 md:top-32 left-6 md:left-10 z-10 flex items-center gap-3">
        <div ref={sealRef} className="text-gold w-12 h-12 md:w-14 md:h-14">
          <StampSeal />
        </div>
        <div className="font-mono-num text-[10px] md:text-xs tracking-[0.3em] uppercase text-paper/70 leading-tight">
          EST.
          <br />
          Chakdara, KPK
        </div>
      </div>

      {/* Headline + CTA block */}
      <div className="relative z-10 px-6 md:px-10 pb-24 md:pb-28 max-w-7xl mx-auto w-full">
        <h1 className="font-display font-semibold text-paper leading-[0.95] text-[15vw] md:text-[9vw] lg:text-[8vw] tracking-tight">
          <span ref={headline1} className="block">
            Practice English.
          </span>
          <span
            ref={headline2}
            className="block italic text-gold"
            style={{ fontWeight: 500 }}
          >
            Build Your Career.
          </span>
        </h1>

        <p
          ref={subRef}
          className="mt-6 md:mt-8 max-w-xl text-paper/80 text-base md:text-lg leading-relaxed"
        >
          Spoken English · IELTS · PTE · Digital Marketing · Career Build-Up —
          rooted in Chakdara, Malakand, Khyber Pakhtunkhwa.
        </p>

        <div
          ref={ctaRef}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <MagneticButton
            href={CHANNEL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            pull={12}
            pulse
            className="inline-flex items-center gap-2 bg-gold text-ink font-semibold text-base px-7 py-3.5 rounded-full hover:bg-gold/90 transition-colors"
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
          <MagneticButton
            href="#programs"
            pull={8}
            className="inline-flex items-center gap-2 border border-paper/40 text-paper font-semibold text-base px-7 py-3.5 rounded-full hover:border-gold hover:text-gold transition-colors"
          >
            Explore Programs
          </MagneticButton>
        </div>

        {/* Watch real video button — links to actual YouTube video */}
        <a
          href={ytWatch(VIDEOS.hero)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 text-paper/70 hover:text-gold transition-colors text-sm group"
        >
          <span className="w-9 h-9 rounded-full border border-paper/40 flex items-center justify-center group-hover:border-gold transition-colors">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          Watch the academy on YouTube
        </a>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHint}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-paper/60"
      >
        <span className="font-mono-num text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
