"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export interface ChapterItem {
  id: string;
  label: string;
}

export const CATERING_CHAPTERS: ChapterItem[] = [
  { id: "top", label: "01 Catering Hub" },
  { id: "party-caterers", label: "02 Occasions" },
  { id: "catering-menus", label: "03 Menus & Rates" },
  { id: "catering-calculator", label: "04 Quote Studio" },
  { id: "kitchen", label: "05 Kitchen" },
  { id: "gallery", label: "06 Gallery" },
  { id: "zones", label: "07 Nagpur Coverage" },
];

export function ScrollProgressRibbon({
  chapters = CATERING_CHAPTERS,
}: {
  chapters?: ChapterItem[];
}) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState(chapters[0]?.id || "top");

  useEffect(() => {
    if (window.innerWidth < 1280) return;

    let rafId = 0;
    const evaluate = () => {
      rafId = 0;
      const mid = window.scrollY + window.innerHeight * 0.4;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= mid) {
          setActiveId((prev) => (prev === chapters[i].id ? prev : chapters[i].id));
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [chapters]);

  return (
    <>
      {/* Ultra-slim Top Golden Scroll Progress Line */}
      <motion.div
        aria-hidden
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-gold-dark via-gold-light to-saffron"
      />

      {/* Desktop Right-Edge Clean Dot Rail (No blank dark capsule clutter) */}
      <aside
        aria-label="Section Chapters"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3"
      >
        {chapters.map((chap) => {
          const active = chap.id === activeId;
          return (
            <a
              key={chap.id}
              href={`#${chap.id}`}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider backdrop-blur-md transition-all duration-200 ${
                  active
                    ? "border-gold/50 bg-[#1B0806]/90 text-gold-light opacity-100 translate-x-0"
                    : "pointer-events-none border-transparent bg-[#1B0806]/85 text-ivory/80 opacity-0 translate-x-2 group-hover:pointer-events-auto group-hover:border-gold/40 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {chap.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "h-2.5 w-2.5 bg-gold ring-4 ring-gold/25 shadow-[0_0_12px_rgba(200,157,84,0.9)]"
                    : "h-2 w-2 bg-ivory/35 ring-1 ring-black/30 group-hover:scale-125 group-hover:bg-gold-light"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
