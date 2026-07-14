"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  pull?: number; // how many px the button shifts toward the cursor
  pulse?: boolean; // optional slow pulse animation
  as?: "a" | "button";
}

/**
 * Magnetic-button behaviour: button visually shifts a few pixels toward the
 * cursor while hovering, springs back with a slight overshoot on mouse-leave.
 * Uses gsap.quickTo for performance.
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  pull = 14,
  pulse = false,
  as = "a",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    gsap.to(el, {
      x: dx * pull,
      y: dy * pull,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.4)",
    });
  };

  useEffect(() => {
    if (!pulse || !ref.current) return;
    const el = ref.current;
    const tl = gsap.to(el, {
      scale: 1.025,
      duration: 1.25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      tl.kill();
    };
  }, [pulse]);

  const sharedProps = {
    ref: ref as any,
    className,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
  };

  if (as === "button") {
    return (
      <button {...sharedProps} onClick={onClick}>
        {children}
      </button>
    );
  }
  return (
    <a {...sharedProps} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
