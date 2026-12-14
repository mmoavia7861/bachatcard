"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Animations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      /* ---------- hero entrance ---------- */
      gsap.fromTo(
        "[data-hero]",
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.1 }
      );
      gsap.fromTo(
        "[data-hero-panel]",
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      /* ---------- pinned hero showcase (reference-style scroll sequence) ---------- */
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isMobile } = context.conditions as { isMobile: boolean };
          const drift = isMobile ? 30 : 58;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "[data-hero-pin]",
              start: "top top+=72",
              end: "+=2600",
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
            },
          });

          // Beat 1 — hero text lifts away, panel expands to full screen
          tl.to("[data-hero-text]", { y: -70, autoAlpha: 0, duration: 1 }, 0)
            .to("[data-hero-text]", { height: 0, paddingTop: 0, paddingBottom: 0, duration: 1 }, 0.15)
            .to("[data-panel-wrap]", { paddingLeft: 0, paddingRight: 0, duration: 1 }, 0.15)
            .to("[data-hero-panel]", { borderTopLeftRadius: 0, borderTopRightRadius: 0, duration: 1 }, 0.15)
            .to("[data-phone]", { y: 34, scale: 1.03, duration: 1 }, 0.15)
            .to("[data-outline='left']", { xPercent: -7, duration: 1.4 }, 0)
            .to("[data-outline='right']", { xPercent: 7, duration: 1.4 }, 0)
            .to("[data-hero-cards]", { x: -drift, rotate: -5, duration: 1.2 }, 0.1)
            .to("[data-hero-coins]", { x: drift, rotate: 5, duration: 1.2 }, 0.1)
            .to("[data-sticker]", { autoAlpha: 0, y: -26, stagger: 0.08, duration: 0.6 }, 0.2)
            .to("[data-hero-badge]", { autoAlpha: 0, scale: 0.8, duration: 0.6 }, 0.2)
            .to("[data-scroll-caption]", { autoAlpha: 1, duration: 0.5 }, 0.8);

          // Beat 2 — phone screens change, notifications slide in/out
          const screens = [2, 3, 4];
          screens.forEach((n, i) => {
            const at = 1.5 + i * 1.35;
            tl.to(`[data-screen='${n - 1}']`, { autoAlpha: 0, y: -34, duration: 0.55 }, at)
              .fromTo(
                `[data-screen='${n}']`,
                { autoAlpha: 0, y: 44 },
                { autoAlpha: 1, y: 0, duration: 0.55 },
                at + 0.12
              )
              .fromTo(
                `[data-notif='${i + 1}']`,
                { autoAlpha: 0, x: i % 2 === 0 ? -70 : 70, rotate: i % 2 === 0 ? -4 : 4 },
                { autoAlpha: 1, x: 0, rotate: 0, duration: 0.55, ease: "power2.out" },
                at + 0.3
              );
            if (i < 2) {
              tl.to(`[data-notif='${i + 1}']`, { autoAlpha: 0, y: -30, duration: 0.45 }, at + 1.05);
            }
          });

          // gentle settle at the end
          tl.to("[data-phone]", { scale: 1.0, duration: 0.6 }, 5.6);
        }
      );

      /* ---------- section reveals ---------- */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          }
        );
      });

      /* ---------- stats counters: real value is in the DOM (SEO),
         animation only counts up from ~80% of it ---------- */
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count || "0");
        const suffix = el.dataset.suffix || "";
        const comma = el.dataset.format === "comma";
        const obj = { v: Math.round(target * 0.8) };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            const n = Math.round(obj.v);
            el.textContent = (comma ? n.toLocaleString("en-US") : String(n)) + suffix;
          },
          onComplete: () => {
            el.textContent = (comma ? target.toLocaleString("en-US") : String(target)) + suffix;
          },
        });
      });

      /* ---------- deal cards stagger ---------- */
      gsap.fromTo(
        "[data-deal]",
        { y: 70, opacity: 0, rotateX: 14, transformPerspective: 900 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-deals-grid]", start: "top 82%" },
        }
      );

      /* ---------- scroll-driven card fan in the dark section ---------- */
      const fan = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-fan]",
          start: "top 85%",
          end: "center center",
          scrub: 0.6,
        },
      });
      fan
        .fromTo("[data-fan-card='left']", { rotate: -4, x: 30 }, { rotate: -18, x: -64, ease: "none" }, 0)
        .fromTo("[data-fan-card='right']", { rotate: 4, x: -30 }, { rotate: 18, x: 64, ease: "none" }, 0)
        .fromTo("[data-fan-card='mid']", { y: 26 }, { y: -16, ease: "none" }, 0);
    });

    return () => ctx.revert();
  }, []);

  return null;
}
