"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ytEmbed, ytWatch } from "@/lib/alnasr/assets";

interface VideoModalState {
  id: string | null;
  title?: string;
}

let openModalFn: ((id: string, title?: string) => void) | null = null;

/** Imperative helper so any component can open the modal. */
export function openVideoModal(id: string, title?: string) {
  openModalFn?.(id, title);
}

export default function VideoModal() {
  const [state, setState] = useState<VideoModalState>({ id: null });
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const open = useCallback((id: string, title?: string) => {
    setState({ id, title });
  }, []);

  useEffect(() => {
    openModalFn = open;
    return () => {
      openModalFn = null;
    };
  }, [open]);

  const close = useCallback(() => {
    const tl = gsap.timeline({
      onComplete: () => setState({ id: null }),
    });
    tl.to(cardRef.current, {
      scale: 0.92,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    }).to(
      overlayRef.current,
      { opacity: 0, duration: 0.25, ease: "power2.in" },
      "-=0.15"
    );
  }, []);

  // Open animation when an id is set
  useEffect(() => {
    if (!state.id) return;
    document.body.style.overflow = "hidden";

    gsap.set(overlayRef.current, { opacity: 0, display: "flex" });
    gsap.set(cardRef.current, { scale: 0.9, opacity: 0, y: 24 });

    const tl = gsap.timeline();
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
    }).to(
      cardRef.current,
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "back.out(1.4)",
      },
      "-=0.15"
    );

    return () => {
      document.body.style.overflow = "";
    };
  }, [state.id]);

  // Esc to close
  useEffect(() => {
    if (!state.id) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.id, close]);

  if (!state.id) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] hidden items-center justify-center p-4 md:p-8 bg-ink/85 backdrop-blur-md"
      onClick={close}
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-4xl bg-ink border border-gold/30 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          onClick={close}
          aria-label="Close video"
          className="absolute -top-3 -right-3 md:top-3 md:right-3 z-10 w-10 h-10 rounded-full bg-gold text-ink font-bold flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative aspect-video w-full bg-ink">
          <iframe
            src={ytEmbed(state.id) + "&autoplay=1"}
            title={state.title ?? "Al-Nasr English Academy video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
            loading="lazy"
          />
        </div>

        {state.title && (
          <div className="px-5 md:px-6 py-4 md:py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-ink">
            <div>
              <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-1">
                Al-Nasr English Academy
              </div>
              <div className="font-display text-base md:text-lg text-paper">
                {state.title}
              </div>
            </div>
            <a
              href={ytWatch(state.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-paper/80 hover:text-gold transition-colors"
            >
              Watch on YouTube
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
