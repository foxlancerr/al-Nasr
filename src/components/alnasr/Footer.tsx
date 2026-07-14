"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";
import MagneticButton from "./MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WHATSAPP_URL = "https://chat.whatsapp.com/L91G2feMRMh9ijaGWEsByO";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com/p/Al-Nasr-English-Academy-61557063164922",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/alnasr6671",
    color: "#E4405F",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@alnasr701",
    color: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.2 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.24-.1z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/channel/UCXzo7Ew4Gtl6OTcOtcxpn7A",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const root = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Final stamp — third & last sanctioned use
      gsap.fromTo(
        sealRef.current,
        { scale: 1.4, opacity: 0, rotate: -10 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        }
      );

      gsap.from(root.current!.querySelectorAll(".fade-up"), {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });

      gsap.from(root.current!.querySelectorAll(".social-icon"), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={root}
      className="bg-ink text-paper pt-24 md:pt-36 pb-10 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Final CTA */}
        <div className="flex flex-col items-center text-center pb-16 md:pb-24 border-b border-paper/15">
          <div ref={sealRef} className="text-gold w-16 h-16 md:w-20 md:h-20 mb-6">
            <StampSeal variant="outline" />
          </div>
          <h2 className="fade-up font-display text-4xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
            Ready to begin?
          </h2>
          <p className="fade-up mt-5 text-paper/80 text-base md:text-lg max-w-xl">
            Message us on WhatsApp — admissions are open. Practice starts the
            very next class.
          </p>
          <div className="fade-up mt-10">
            <MagneticButton
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              pull={12}
              pulse
              className="inline-flex items-center gap-2 bg-gold text-ink font-semibold text-base px-8 py-4 rounded-full hover:bg-gold/90 transition-colors"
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
            </MagneticButton>
          </div>
        </div>

        {/* Footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pt-12 md:pt-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="text-gold w-9 h-9">
                <StampSeal />
              </span>
              <div className="font-display text-lg font-semibold leading-none">
                Al-Nasr
                <span className="block font-sans text-[10px] tracking-[0.25em] uppercase text-paper/60 mt-1">
                  English Academy
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-paper/70 leading-relaxed max-w-xs">
              A small-town English academy competing with national platforms by
              being more honest, more personal, and more local.
            </p>
          </div>

          <div>
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
              Contact
            </div>
            <ul className="space-y-2 text-sm text-paper/80">
              <li>
                <a href="tel:+923464565223" className="hover:text-gold transition-colors">
                  0346-4565223
                </a>
              </li>
              <li>
                <a href="tel:+923139671715" className="hover:text-gold transition-colors">
                  0313-9671715
                </a>
              </li>
              <li className="pt-2 text-paper/60">
                Near Madina Hospital, Chakdara,
                <br />
                Tehsil Malakand, KPK, Pakistan
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
              Programs
            </div>
            <ul className="space-y-2 text-sm text-paper/80">
              <li>
                <a href="#programs" className="hover:text-gold transition-colors">
                  Spoken English
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-gold transition-colors">
                  IELTS &amp; PTE
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-gold transition-colors">
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-gold transition-colors">
                  Career Build-Up
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-gold transition-colors">
                  Female-Only Batches
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono-num text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
              Follow
            </div>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="social-icon w-11 h-11 rounded-full border border-paper/30 flex items-center justify-center text-paper/80 hover:border-transparent hover:text-paper transition-all duration-300"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      s.color;
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "transparent";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "";
                    (e.currentTarget as HTMLElement).style.borderColor = "";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-paper/15 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-paper/50">
          <div>
            © {new Date().getFullYear()} Al-Nasr English Academy. Chakdara,
            Malakand, KPK.
          </div>
          <div className="font-mono-num tracking-[0.2em] uppercase">
            Stamped · Sealed · Verified
          </div>
        </div>
      </div>
    </footer>
  );
}
