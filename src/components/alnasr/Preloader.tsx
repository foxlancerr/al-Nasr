// "use client";

// import { useEffect, useRef, useState, useCallback } from "react";
// import { gsap } from "gsap";
// import StampSeal from "./StampSeal";

// const PRELOADER_MAX_MS = 2200; // absolute hard cap

// export default function Preloader() {
//   const wrapRef = useRef<HTMLDivElement>(null);
//   const sealRef = useRef<HTMLDivElement>(null);
//   const wordmarkRef = useRef<HTMLDivElement>(null);


//   // Lazy initial state — skip preloader entirely on repeat visits or reduced motion.
//   const [done, setDone] = useState(() => {
//     if (typeof window === "undefined") return false;
//     const prefersReduced = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;
//     if (prefersReduced) return true;
//     return !!sessionStorage.getItem("alnasr_preloader_seen");
//   });


 

//   // Stable callback so the timeout always has the latest ref
//   const finish = useCallback(() => {
//     setDone(true);
//   }, []);

//   useEffect(() => {
//     if (done) return;
//     sessionStorage.setItem("alnasr_preloader_seen", "1");

//     let tl: gsap.core.Timeline | null = null;
//     let cleaned = false;

//     const cleanup = () => {
//       if (cleaned) return;
//       cleaned = true;
//       if (tl) {
//         tl.kill();
//         tl = null;
//       }
//     };

//     // === SAFETY NET 1: Hard timeout — absolute max time ===
//     const hardTimeout = window.setTimeout(() => {
//       console.warn("[preloader] hard timeout — forcing close");
//       cleanup();
//       finish();
//     }, PRELOADER_MAX_MS);

//     // === SAFETY NET 2: GSAP timeline onComplete — normal exit ===
//     tl = gsap.timeline({
//       onComplete: () => {
//         window.clearTimeout(hardTimeout);
//         cleanup();
//         finish();
//       },
//     });

//     // Build the animation — wrap each .to() in a null check so a missing
//     // ref never throws and kills the timeline silently.
//     try {
//       tl.set(wrapRef.current, { y: "0%", yPercent: 0, opacity: 1, display: "flex" })
//         .set(sealRef.current, { scale: 1.4, opacity: 0, rotate: -12 })
//         .set(wordmarkRef.current, { opacity: 0, y: 12 })
//         .to(
//           sealRef.current,
//           {
//             scale: 1,
//             opacity: 1,
//             rotate: 0,
//             duration: 0.5,
//             ease: "back.out(1.4)",
//           },
//           0.1
//         )
//         .to(
//           wordmarkRef.current,
//           { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
//           0.4
//         )
//         .to({}, { duration: 0.35 })
//         .to(
//           wrapRef.current,
//           {
//             yPercent: -100,
//             duration: 0.6,
//             ease: "power3.inOut",
//           },
//           "+=0"
//         );
//     } catch (err) {
//       // If timeline build fails, close immediately (deferred to avoid
//       // synchronous setState-in-effect warning)
//       console.warn("[preloader] timeline build error:", err);
//       window.clearTimeout(hardTimeout);
//       cleanup();
//       Promise.resolve().then(finish);
//       return;
//     }

//     // === SAFETY NET 3: Visibility change — if tab hidden during preload, force close on return ===
//     const onVisibility = () => {
//       if (!document.hidden) {
//         // Tab visible again — give it 500ms to finish, then force close
//         setTimeout(() => {
//           // If preloader is still showing, force close
//           if (wrapRef.current && wrapRef.current.style.display !== "none") {
//             // Check if the wrap is still in its initial state
//             const transform = window.getComputedStyle(wrapRef.current).transform;
//             if (!transform.includes("matrix")) {
//               console.warn("[preloader] visibility force-close");
//               window.clearTimeout(hardTimeout);
//               cleanup();
//               finish();
//             }
//           }
//         }, 500);
//       }
//     };
//     document.addEventListener("visibilitychange", onVisibility);

//     return () => {
//       window.clearTimeout(hardTimeout);
//       document.removeEventListener("visibilitychange", onVisibility);
//       cleanup();
//     };
//   }, [done, finish]);

//   // === SAFETY NET 4: If somehow still showing after mount + 3s, force unmount via CSS ===
//   // This is the last-resort belt-and-suspenders check.
//   useEffect(() => {
//     if (done) return;
//     const emergencyTimer = window.setTimeout(() => {
//       console.warn("[preloader] EMERGENCY force-close");
//       if (wrapRef.current) {
//         wrapRef.current.style.display = "none";
//       }
//       finish();
//     }, PRELOADER_MAX_MS + 800);

//     return () => window.clearTimeout(emergencyTimer);
//   }, [done, finish]);

//   if (done) return null;

//   return (
//     <div
//       ref={wrapRef}
//       className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-paper"
//       style={{ pointerEvents: "none" }}
//     >
//       <div ref={sealRef} className="text-gold w-24 h-24 md:w-28 md:h-28">
//         <StampSeal variant="outline" />
//       </div>
//       <div
//         ref={wordmarkRef}
//         className="mt-6 text-center font-mono-num text-[10px] md:text-xs tracking-[0.4em] text-paper/80 uppercase"
//       >
//         Al-Nasr English Academy
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import StampSeal from "./StampSeal";

const PRELOADER_MAX_MS = 2200;

export default function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReduced ||
      sessionStorage.getItem("alnasr_preloader_seen")
    ) {
      setDone(true);
      return;
    }

    sessionStorage.setItem("alnasr_preloader_seen", "1");

    if (!wrapRef.current || !sealRef.current || !wordmarkRef.current) {
      setDone(true);
      return;
    }

    const timeout = window.setTimeout(() => {
      setDone(true);
    }, PRELOADER_MAX_MS);

    const tl = gsap.timeline({
      onComplete: () => {
        clearTimeout(timeout);
        setDone(true);
      },
    });

    tl.set(wrapRef.current, {
      yPercent: 0,
      opacity: 1,
    })
      .set(sealRef.current, {
        scale: 1.4,
        opacity: 0,
        rotate: -12,
      })
      .set(wordmarkRef.current, {
        opacity: 0,
        y: 12,
      })
      .to(
        sealRef.current,
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.5,
          ease: "back.out(1.4)",
        },
        0.1
      )
      .to(
        wordmarkRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        },
        0.4
      )
      .to({}, { duration: 0.35 })
      .to(wrapRef.current, {
        yPercent: -100,
        duration: 0.6,
        ease: "power3.inOut",
      });

    return () => {
      clearTimeout(timeout);
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[100] flex items-center justify-center flex-col bg-ink text-paper pointer-events-none"
    >
      <div ref={sealRef} className="w-24 h-24 md:w-28 md:h-28 text-gold">
        <StampSeal variant="outline" />
      </div>

      <div
        ref={wordmarkRef}
        className="mt-6 text-center font-mono-num text-[10px] md:text-xs tracking-[0.4em] uppercase text-paper/80"
      >
        Al-Nasr English Academy
      </div>
    </div>
  );
}