"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Light reveal animations for subpages — section reveals and deal-card
 * stagger only. The homepage keeps its own pinned sequence (Animations).
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-deals-grid]").forEach((grid) => {
        const cards = grid.querySelectorAll("[data-deal]");
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { y: 56, opacity: 0, rotateX: 10, transformPerspective: 900 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: grid, start: "top 88%" },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
