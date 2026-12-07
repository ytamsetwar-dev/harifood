"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: "gold" | "saffron";
}

/**
 * 60fps 3D-projected golden saffron & spice ember canvas for desktop viewports.
 * Automatically disabled on touch/mobile devices to guarantee silky 60fps native mobile scroll.
 */
export function AmbientGoldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileOrTouch =
      window.innerWidth < 1024 ||
      window.matchMedia("(pointer: coarse)").matches;

    if (prefersReduced || isMobileOrTouch) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = width / 2;
    let mouseY = height / 2;

    const count = 36;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.3 + 0.1),
      size: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.45 + 0.14,
      hue: Math.random() > 0.3 ? "gold" : "saffron",
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const offsetX = (mouseX / width - 0.5) * 16;
      const offsetY = (mouseY / height - 0.5) * 12;

      for (const p of particles) {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const px = p.x + offsetX * p.z;
        const py = p.y + offsetY * p.z;
        const radius = p.size * p.z;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius * 3);
        if (p.hue === "gold") {
          grad.addColorStop(0, `rgba(243, 220, 172, ${p.alpha})`);
          grad.addColorStop(0.5, `rgba(200, 157, 84, ${p.alpha * 0.45})`);
          grad.addColorStop(1, "rgba(200, 157, 84, 0)");
        } else {
          grad.addColorStop(0, `rgba(242, 152, 73, ${p.alpha})`);
          grad.addColorStop(0.5, `rgba(224, 122, 34, ${p.alpha * 0.38})`);
          grad.addColorStop(1, "rgba(224, 122, 34, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block opacity-60"
    />
  );
}
