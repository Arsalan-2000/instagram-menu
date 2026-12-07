"use client";

import { useEffect, useRef } from "react";

/**
 * SnowBackground — upgraded
 *
 * Layers (back to front):
 *   1. Aurora gradient blobs (slowly morphing colored light)
 *   2. Far crystal layer (small, dim, slow) — parallax depth
 *   3. Mid crystal layer (medium) — main flake field
 *   4. Near crystal layer (large, bright, fast) — depth foreground
 *   5. Sparkle dust (tiny twinkling points)
 *   6. Frost veil (readable text)
 *
 * Scroll / touch flick speeds up the spin animation of every crystal,
 * eased back to baseline shortly after scrolling stops.
 */

// Snowflake SVG path library — hand-tuned for crisp silhouettes.
const FLAKE_PATHS: string[] = [
  // 6-arm star with chevrons
  "M50 4 L50 96 M14 22 L86 78 M86 22 L14 78 M50 4 L42 16 L58 16 Z M50 96 L42 84 L58 84 Z M14 22 L18 34 L8 30 Z M86 78 L82 66 L92 70 Z M86 22 L82 34 L92 30 Z M14 78 L18 66 L8 70 Z",
  // 6-spoke with barbs
  "M50 6 L50 94 M9 28 L91 72 M91 28 L9 72 M50 18 L42 26 M50 18 L58 26 M50 82 L42 74 M50 82 L58 74 M20 32 L26 30 M20 32 L22 38 M80 68 L74 70 M80 68 L78 62 M80 32 L74 30 M80 32 L78 38 M20 68 L26 70 M20 68 L22 62",
  // Diamond cross
  "M50 6 L50 94 M6 50 L94 50 M18 18 L82 82 M82 18 L18 82 M50 22 L42 30 L50 38 L58 30 Z",
  // Soft hex
  "M50 8 L86 28 L86 72 L50 92 L14 72 L14 28 Z M50 8 L50 92 M14 28 L86 72 M86 28 L14 72",
  // Spiky star
  "M50 6 L50 94 M12 28 L88 72 M88 28 L12 72 M50 22 L40 14 M50 22 L60 14 M50 78 L40 86 M50 78 L60 86 M22 28 L14 22 M22 28 L14 34 M78 72 L86 78 M78 72 L86 66 M78 28 L86 22 M78 28 L86 34 M22 72 L14 78 M22 72 L14 66",
  // Cross with center diamond
  "M50 10 L50 90 M10 50 L90 50 M22 22 L78 78 M78 22 L22 78 M50 30 L60 50 L50 70 L40 50 Z",
];

type CrystalConfig = {
  leftPct: number;
  size: number;
  fallDuration: number;
  spinDuration: number;
  delay: number;
  drift: number;
  opacity: number;
  pathIndex: number;
  blurPx: number; // depth-of-field blur for parallax layers
};

type LayerSpec = {
  count: number;
  sizeMin: number;
  sizeRange: number;
  fallMin: number;
  fallRange: number;
  spinMin: number;
  spinRange: number;
  opacityBase: number;
  opacityRange: number;
  blur: number;
  driftRange: number;
  seed: number;
};

function buildLayer(spec: LayerSpec): CrystalConfig[] {
  let s = spec.seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const arr: CrystalConfig[] = [];
  for (let i = 0; i < spec.count; i++) {
    arr.push({
      leftPct: rand() * 100,
      size: spec.sizeMin + rand() * spec.sizeRange,
      fallDuration: spec.fallMin + rand() * spec.fallRange,
      spinDuration: spec.spinMin + rand() * spec.spinRange,
      delay: -rand() * 40,
      drift: (rand() - 0.5) * spec.driftRange,
      opacity: spec.opacityBase + rand() * spec.opacityRange,
      pathIndex: Math.floor(rand() * FLAKE_PATHS.length),
      blurPx: spec.blur,
    });
  }
  return arr;
}

type Sparkle = {
  leftPct: number;
  topPct: number;
  size: number;
  delay: number;
  duration: number;
};

function buildSparkles(count: number, seed: number): Sparkle[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const arr: Sparkle[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      leftPct: rand() * 100,
      topPct: rand() * 100,
      size: 1.5 + rand() * 2.5,
      delay: -rand() * 6,
      duration: 3 + rand() * 4,
    });
  }
  return arr;
}

export default function SnowBackground() {
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 768px)").matches ||
        Math.min(window.innerWidth, window.innerHeight) < 600);

    // Three parallax depth layers.
    const far = buildLayer({
      count: isMobile ? 14 : 30,
      sizeMin: 10,
      sizeRange: 16,
      fallMin: 26,
      fallRange: 18,
      spinMin: 28,
      spinRange: 24,
      opacityBase: 0.25,
      opacityRange: 0.25,
      blur: 1.5,
      driftRange: 120,
      seed: 7,
    });
    const mid = buildLayer({
      count: isMobile ? 18 : 40,
      sizeMin: 20,
      sizeRange: 26,
      fallMin: 16,
      fallRange: 16,
      spinMin: 14,
      spinRange: 18,
      opacityBase: 0.55,
      opacityRange: 0.35,
      blur: 0,
      driftRange: 200,
      seed: 42,
    });
    const near = buildLayer({
      count: isMobile ? 8 : 16,
      sizeMin: 38,
      sizeRange: 32,
      fallMin: 11,
      fallRange: 9,
      spinMin: 7,
      spinRange: 9,
      opacityBase: 0.7,
      opacityRange: 0.3,
      blur: 0,
      driftRange: 260,
      seed: 91,
    });

    const layers: { ref: HTMLDivElement | null; cfg: CrystalConfig[] }[] = [
      { ref: farRef.current, cfg: far },
      { ref: midRef.current, cfg: mid },
      { ref: nearRef.current, cfg: near },
    ];

    const allNodes: HTMLElement[] = [];

    layers.forEach(({ ref, cfg }) => {
      if (!ref) return;
      cfg.forEach((c) => {
        const wrap = document.createElement("div");
        wrap.className = "crystal";
        wrap.style.left = `${c.leftPct}%`;
        wrap.style.setProperty("--drift", `${c.drift}px`);
        wrap.style.setProperty("--crystal-fall-duration", `${c.fallDuration}s`);
        wrap.style.setProperty("--crystal-base-duration", `${c.spinDuration}s`);
        wrap.style.animationDelay = `${c.delay}s`;
        wrap.style.opacity = `${c.opacity}`;
        wrap.style.width = `${c.size}px`;
        wrap.style.height = `${c.size}px`;
        if (c.blurPx > 0) {
          wrap.style.filter = `drop-shadow(0 0 6px rgba(180, 220, 255, 0.6)) blur(${c.blurPx}px)`;
        }
        wrap.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${FLAKE_PATHS[c.pathIndex]}"/></svg>`;
        ref.appendChild(wrap);
        allNodes.push(wrap);
      });
    });

    // -------- Sparkle dust --------
    const sparkles = buildSparkles(isMobile ? 28 : 70, 137);
    const sparkleHost = rootRef.current?.querySelector(".sparkle-layer") as
      | HTMLElement
      | null;
    const sparkleNodes: HTMLElement[] = [];
    if (sparkleHost) {
      sparkles.forEach((sp) => {
        const dot = document.createElement("div");
        dot.className = "sparkle";
        dot.style.left = `${sp.leftPct}%`;
        dot.style.top = `${sp.topPct}%`;
        dot.style.width = `${sp.size}px`;
        dot.style.height = `${sp.size}px`;
        dot.style.animationDelay = `${sp.delay}s`;
        dot.style.animationDuration = `${sp.duration}s`;
        sparkleHost.appendChild(dot);
        sparkleNodes.push(dot);
      });
    }

    // -------- Scroll / touch driven spin speed --------
    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0;
    let targetMul = 1;
    let currentMul = 1;
    let raf = 0;
    let idleTimer = 0;

    // Cache baseline durations once so we don't read getComputedStyle every frame.
    const baseDurations = allNodes.map((n) => {
      const v = parseFloat(
        getComputedStyle(n).getPropertyValue("--crystal-base-duration")
      );
      return Number.isFinite(v) && v > 0 ? v : 16;
    });

    const applyMul = (mul: number) => {
      for (let i = 0; i < allNodes.length; i++) {
        const svg = allNodes[i].querySelector("svg") as SVGElement | null;
        if (svg) {
          svg.style.animationDuration = `${Math.max(0.5, baseDurations[i] / mul)}s`;
        }
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastY;
      const dt = Math.max(1, now - lastT);
      velocity = Math.abs(dy) / dt;
      lastY = window.scrollY;
      lastT = now;
      targetMul = Math.min(8, 1 + velocity * 3.2);
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        targetMul = 1;
      }, 220);
    };

    const loop = () => {
      currentMul += (targetMul - currentMul) * 0.14;
      if (Math.abs(currentMul - targetMul) > 0.02) {
        applyMul(currentMul);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        targetMul = Math.max(targetMul, 3.5);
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
      allNodes.forEach((n) => n.remove());
      sparkleNodes.forEach((n) => n.remove());
    };
  }, []);

  return (
    <div className="snow-stage" ref={rootRef} aria-hidden="true">
      {/* 1. Aurora gradient backdrop */}
      <div className="aurora">
        <div className="aurora-blob aurora-blob--a" />
        <div className="aurora-blob aurora-blob--b" />
        <div className="aurora-blob aurora-blob--c" />
      </div>

      {/* 2-4. Three parallax crystal layers */}
      <div className="snow-layer snow-layer--far" ref={farRef} />
      <div className="snow-layer snow-layer--mid" ref={midRef} />
      <div className="snow-layer snow-layer--near" ref={nearRef} />

      {/* 5. Twinkling dust */}
      <div className="sparkle-layer" />

      {/* 6. Frost veil for readability */}
      <div className="frost-veil" />
    </div>
  );
}
