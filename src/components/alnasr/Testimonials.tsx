"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";
import { openVideoModal } from "./VideoModal";
import { TESTIMONIAL_VIDEOS, ytThumb, ytWatch } from "@/lib/alnasr/assets";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Testimonials() {
  const root = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((idx: number) => {
    const total = TESTIMONIAL_VIDEOS.length;
    const next = (idx + total) % total;
    setActive(next);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setActive((a) => (a + 1) % TESTIMONIAL_VIDEOS.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused]);

  // Animate the track on active change
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.scrollWidth / TESTIMONIAL_VIDEOS.length;
    const center = (active + 0.5) * cardWidth - window.innerWidth / 2;

    gsap.to(track, {
      x: -center,
      duration: 0.8,
      ease: "power3.inOut",
    });

    const cards = track.querySelectorAll<HTMLElement>(".t-card");
    cards.forEach((c, i) => {
      const isActiveCard = i === active;
      gsap.to(c, {
        scale: isActiveCard ? 1 : 0.84,
        opacity: isActiveCard ? 1 : 0.45,
        duration: 0.6,
        ease: "power3.out",
      });
      const stamp = c.querySelector<HTMLElement>(".t-stamp");
      if (stamp) {
        if (isActiveCard) {
          gsap.fromTo(
            stamp,
            { scale: 1.4, opacity: 0, rotate: -8 },
            {
              scale: 1,
              opacity: 0.9,
              rotate: 0,
              duration: 0.55,
              ease: "back.out(1.4)",
              delay: 0.3,
            }
          );
        } else {
          gsap.to(stamp, { opacity: 0, duration: 0.2 });
        }
      }
    });
  }, [active]);

  // Pause when tab hidden or out of view
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    let st: ScrollTrigger | null = null;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReduced) {
      st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => setPaused(!self.isActive),
      });
    }
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      st?.kill();
    };
  }, []);

  return (
    <section
      ref={root}
      id="stories"
      className="bg-paper text-ink py-24 md:py-36 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="px-6 md:px-10 max-w-7xl mx-auto mb-12 md:mb-16">
        <span className="font-mono-num text-[10px] tracking-[0.4em] uppercase text-gold">
          Voices
        </span>
        <h2 className="mt-4 font-display text-5xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
          What our students say.
        </h2>
        <div className="h-px w-24 bg-gold mt-4" />
        <p className="mt-5 text-slate text-base md:text-lg max-w-2xl">
          Real clips from the academy&rsquo;s YouTube channel — every
          testimonial is a real classroom moment. Tap any card to play the
          full video.
        </p>
      </div>

      <div className="relative">
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-center gap-8 md:gap-16 px-6 md:px-10 will-change-transform"
            style={{ width: "max-content" }}
          >
            {TESTIMONIAL_VIDEOS.map((t, i) => (
              <article
                key={i}
                className="t-card relative shrink-0 w-[85vw] sm:w-[560px] md:w-[640px] bg-white border border-ink/10 rounded-lg overflow-hidden will-change-transform"
                style={{ transformOrigin: "center" }}
              >
                {/* Click-to-play video thumbnail */}
                <button
                  onClick={() => openVideoModal(t.id, t.name)}
                  className="relative w-full aspect-video bg-ink group cursor-pointer"
                  aria-label={`Play ${t.name} video`}
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${ytThumb(t.id, "max")}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                    aria-hidden
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gold/90 text-ink flex items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-xl">
                      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 font-mono-num text-[10px] tracking-[0.3em] uppercase text-paper/80 bg-ink/40 backdrop-blur-sm px-2.5 py-1 rounded">
                    Tap to Play
                  </div>
                </button>

                <div className="relative p-6 md:p-8">
                  <div className="t-stamp absolute -top-7 right-6 w-14 h-14 md:w-16 md:h-16 text-gold opacity-0">
                    <StampSeal variant="outline" />
                  </div>

                  <svg
                    viewBox="0 0 60 50"
                    className="w-8 h-8 text-gold mb-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path
                      d="M14 38 C8 38 4 33 4 27 C4 19 9 12 17 8 M40 38 C34 38 30 33 30 27 C30 19 35 12 43 8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <p className="font-display text-lg md:text-xl lg:text-2xl leading-snug text-ink/90 italic">
                    {t.quote}
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <div className="h-px w-12 bg-gold" />
                    <div>
                      <div className="font-display text-base md:text-lg text-ink">
                        {t.name}
                      </div>
                      <div className="font-mono-num text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-slate mt-0.5">
                        {t.role}
                      </div>
                    </div>
                    <div className="flex-1" />
                    <a
                      href={ytWatch(t.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate hover:text-gold transition-colors"
                      aria-label="Watch on YouTube"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Dots + arrows */}
      <div className="mt-12 md:mt-16 px-6 md:px-10 max-w-7xl mx-auto flex items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          {TESTIMONIAL_VIDEOS.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-gold" : "w-2 bg-ink/25 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(active - 1)}
            className="w-11 h-11 rounded-full border border-ink/30 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => go(active + 1)}
            className="w-11 h-11 rounded-full border border-ink/30 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
