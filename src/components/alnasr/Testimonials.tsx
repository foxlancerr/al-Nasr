"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Yasar",
    role: "First Presentation · Career Build-Up",
    quote:
      "I gave my very first presentation at Al-Nasr. We filmed it, reviewed it together, and I rebuilt it the next week. That single exercise taught me more about confidence than years of memorizing grammar.",
  },
  {
    name: "IELTS Batch Student",
    role: "IELTS Preparation",
    quote:
      "Nasrullah sir doesn't teach you to pass — he teaches you to speak. By the time I sat for the exam, the band felt like a side effect, not the goal.",
  },
  {
    name: "Online Class Student",
    role: "Online Spoken English",
    quote:
      "I joined the online batch from outside Chakdara. The biggest surprise was that I had to talk in every class. There was no hiding at the back of the room.",
  },
  {
    name: "Female Batch Student",
    role: "Female-Only Batch",
    quote:
      "The separate female batch made it possible for me to join. The pace, the comfort, the trust — it changed how I see my own English.",
  },
  {
    name: "Presentation Day Participant",
    role: "2-Week Interview & Presentation Course",
    quote:
      "In two weeks I went from refusing to stand up, to filming a five-minute talk and answering questions. That's not a course. That's a reset.",
  },
];

export default function Testimonials() {
  const root = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((idx: number) => {
    const total = TESTIMONIALS.length;
    const next = (idx + total) % total;
    setActive(next);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setActive((a) => (a + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused]);

  // Animate the track on active change
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.scrollWidth / TESTIMONIALS.length;
    const center = (active + 0.5) * cardWidth - window.innerWidth / 2;

    gsap.to(track, {
      x: -center,
      duration: 0.8,
      ease: "power3.inOut",
    });

    // Highlight active card, dim others
    const cards = track.querySelectorAll<HTMLElement>(".t-card");
    cards.forEach((c, i) => {
      const isActiveCard = i === active;
      gsap.to(c, {
        scale: isActiveCard ? 1 : 0.84,
        opacity: isActiveCard ? 1 : 0.45,
        duration: 0.6,
        ease: "power3.out",
      });
      // Stamp on active card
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
      </div>

      <div className="relative">
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-center gap-8 md:gap-16 px-6 md:px-10 will-change-transform"
            style={{ width: "max-content" }}
          >
            {TESTIMONIALS.map((t, i) => (
              <article
                key={i}
                className="t-card relative shrink-0 w-[85vw] sm:w-[560px] md:w-[640px] bg-white border border-ink/10 rounded-lg p-8 md:p-12 will-change-transform"
                style={{ transformOrigin: "center" }}
              >
                <div className="t-stamp absolute -top-6 -right-6 w-16 h-16 md:w-20 md:h-20 text-gold opacity-0">
                  <StampSeal variant="outline" />
                </div>

                <svg
                  viewBox="0 0 60 50"
                  className="w-10 h-10 text-gold mb-6"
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

                <p className="font-display text-xl md:text-2xl lg:text-3xl leading-snug text-ink/90 italic">
                  {t.quote}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-gold" />
                  <div>
                    <div className="font-display text-lg text-ink">
                      {t.name}
                    </div>
                    <div className="font-mono-num text-[11px] tracking-[0.2em] uppercase text-slate mt-0.5">
                      {t.role}
                    </div>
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
          {TESTIMONIALS.map((_, i) => (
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
