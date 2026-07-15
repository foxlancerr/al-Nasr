"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StampSeal from "./StampSeal";
import MagneticButton from "./MagneticButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Programs", id: "programs" },
  { label: "Classroom", id: "classroom" },
  { label: "Achievements", id: "achievements" },
  { label: "Schedule", id: "schedule" },
  { label: "Fees", id: "fees" },
  { label: "Admissions", id: "admissions" },
];

const WHATSAPP_URL = "https://chat.whatsapp.com/L91G2feMRMh9ijaGWEsByO";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Scroll-shrink state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section detection via ScrollTrigger
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => {
          if (self.isActive) setActiveId(id);
        },
      });
      triggers.push(st);
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  // Animated underline that slides between active items.
  useEffect(() => {
    const ul = listRef.current;
    const underline = underlineRef.current;
    if (!ul || !underline) return;

    const activeLi = ul.querySelector<HTMLElement>(
      `li[data-id="${activeId}"]`
    );
    if (!activeLi) return;

    const ulRect = ul.getBoundingClientRect();
    const liRect = activeLi.getBoundingClientRect();

    gsap.to(underline, {
      x: liRect.left - ulRect.left,
      width: liRect.width,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [activeId]);

  // Smooth-scroll to section on click
  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/70 backdrop-blur-md py-3 shadow-[0_8px_30px_rgba(18,40,61,0.18)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          className="flex items-center gap-3 text-paper"
        >
          <span
            className={`text-gold transition-all duration-500 ${
              scrolled ? "w-8 h-8" : "w-10 h-10"
            }`}
          >
            <StampSeal />
          </span>
          <span className="font-display text-base md:text-lg font-semibold tracking-tight leading-none">
            Al-Nasr
            <span className="block font-sans text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-paper/60 mt-0.5">
              English Academy
            </span>
          </span>
        </a>

        {/* Center links */}
        <ul
          ref={listRef}
          className="hidden lg:flex items-center gap-7 relative text-paper/85 text-sm font-medium"
        >
          {NAV_LINKS.map((l) => (
            <li key={l.id} data-id={l.id} className="relative py-1">
              <a
                href={`#${l.id}`}
                onClick={(e) => handleClick(e, l.id)}
                className="hover:text-gold transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
          {/* sliding underline */}
          <span
            ref={underlineRef}
            className="absolute -bottom-1 left-0 h-[2px] bg-gold"
            style={{ width: 0 }}
          />
        </ul>

        {/* WhatsApp CTA */}
        <MagneticButton
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          pull={10}
          className="hidden sm:inline-flex items-center gap-2 bg-gold text-ink font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-gold/90 transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          WhatsApp
        </MagneticButton>
      </div>
    </nav>
  );
}
