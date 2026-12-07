"use client";

import { useEffect, useRef } from "react";

/**
 * SnowBackground
 * Renders animated snow crystals that fall and spin across the whole viewport.
 * When the user scrolls (faster or with more momentum), the crystal spin
 * animation speeds up. When scrolling stops, the speed eases back to baseline.
 */

// A handful of hand-drawn snowflake SVG paths for variety.
const FLAKE_PATHS: string[] = [
  // 6-arm star
  "M50 4 L50 96 M14 22 L86 78 M86 22 L14 78 M50 4 L42 16 L58 16 Z M50 96 L42 84 L58 84 Z M14 22 L18 34 L8 30 Z M86 78 L82 66 L92 70 Z M86 22 L82 34 L92 30 Z M14 78 L18 66 L8 70 Z",
  // Simple 6-spoke with barbs
  "M50 6 L50 94 M9 28 L91 72 M91 28 L9 72 M50 18 L42 26 M50 18 L58 26 M50 82 L42 74 M50 82 L58 74 M20 32 L26 30 M20 32 L22 38 M80 68 L74 70 M80 68 L78 62 M80 32 L74 30 M80 32 L78 38 M20 68 L26 70 M20 68 L22 62",
  // Diamond cross
  "M50 6 L50 94 M6 50 L94 50 M18 18 L82 82 M82 18 L18 82 M50 22 L42 30 L50 38 L58 30 Z",
  // Soft hex
  "M50 8 L86 28 L86 72 L50 92 L14 72 L14 28 Z M50 8 L50 92 M14 28 L86 72 M86 28 L14 72",
];

type CrystalConfig = {
  leftPct: number;
  size: number;
  fallDuration: number; // seconds
  spinDuration: number; // seconds baseline
  delay: number; // seconds
  drift: number; // px horizontal drift
  opacity: number;
  pathIndex: number;
};

// Build a stable set of crystals. Number scales with viewport width so mobile
// devices are not overdrawn.
function buildCrystals(count: number, seed: number): CrystalConfig[] {
  // simple deterministic PRNG so SSR & client match
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const arr: CrystalConfig[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      leftPct: rand() * 100,
      size: 18 + rand() * 38,
      fallDuration: 14 + rand() * 18,
      spinDuration: 10 + rand() * 22,
      delay: -rand() * 30,
      drift: (rand() - 0.5) * 220,
      opacity: 0.55 + rand() * 0.4,
      pathIndex: Math.floor(rand() * FLAKE_PATHS.length),
    });
  }
  return arr;
}

export default function SnowBackground() {
  const layerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 768px)").matches ||
        Math.min(window.innerWidth, window.innerHeight) < 600);

    // Fewer crystals on mobile for performance.
    const count = isMobile ? 26 : 60;
    const crystals = buildCrystals(count, 42);

    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return;

    // Build crystal DOM nodes once.
    const nodes: HTMLElement[] = [];
    crystals.forEach((c) => {
      const wrap = document.createElement("div");
      wrap.className = "crystal";
      wrap.style.left = `${c.leftPct}%`;
      wrap.style.setProperty("--drift", `${c.drift}px`);
      wrap.style.setProperty("--crystal-fall-duration", `${c.fallDuration}s`);
      wrap.style.setProperty("--crystal-base-duration", `${c.spinDuration}s`);
      wrap.style.animationDelay = `${c.delay}s`;
      wrap.style.opacity = `${c.opacity}`;

      const sizePx = `${c.size}px`;
      wrap.style.width = sizePx;
      wrap.style.height = sizePx;

      wrap.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${FLAKE_PATHS[c.pathIndex]}"/></svg>`;
      layer.appendChild(wrap);
      nodes.push(wrap);
    });

    // -------- Scroll-driven spin speed --------
    // We track the most recent scroll velocity and map it to a multiplier
    // applied to the spin animation duration. Faster scroll => shorter
    // duration => faster spin.
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0; // px per ms
    let targetMul = 1;
    let currentMul = 1;
    let raf = 0;
    let idleTimer = 0;

    const applyMul = (mul: number) => {
      nodes.forEach((n) => {
        const svg = n.querySelector("svg");
        if (svg) {
          // baseline duration stored in CSS var
          const base = parseFloat(
            getComputedStyle(n).getPropertyValue("--crystal-base-duration")
          ) || 16;
          (svg as SVGElement).style.animationDuration = `${Math.max(0.6, base / mul)}s`;
        }
      });
    };

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastY;
      const dt = Math.max(1, now - lastT);
      velocity = Math.abs(dy) / dt;
      lastY = window.scrollY;
      lastT = now;

      // Map velocity (px/ms) to a multiplier. 0 -> 1x, ~2 px/ms -> 6x.
      targetMul = Math.min(7, 1 + velocity * 3);

      // ease back to baseline shortly after scrolling stops
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        targetMul = 1;
      }, 220);
    };

    const loop = () => {
      // smooth approach toward target
      currentMul += (targetMul - currentMul) * 0.12;
      if (Math.abs(currentMul - targetMul) > 0.02) {
        applyMul(currentMul);
      } else if (Math.abs(currentMul - 1) > 0.02) {
        // also apply once when easing back
        applyMul(currentMul);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Also react to touch flick inertia on mobile: wheel events on desktop are
    // captured by scroll, but on iOS Safari scroll-driven velocity can lag. We
    // add a small pointermove boost when the user drags.
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        targetMul = Math.max(targetMul, 3);
        clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          targetMul = 1;
        }, 260);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      nodes.forEach((n) => n.remove());
    };
  }, []);

  return (
    <div className="snow-stage" ref={rootRef} aria-hidden="true">
      <div className="snow-layer" ref={layerRef} />
      <div className="frost-veil" />
    </div>
  );
}
