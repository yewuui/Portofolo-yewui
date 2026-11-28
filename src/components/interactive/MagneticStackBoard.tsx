"use client";

import { useEffect, useRef } from "react";
import { techTiles } from "@/data/experience";
import { TwilightCentipede } from "@/components/interactive/TwilightCentipede";

export function MagneticStackBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    // Cache board-relative tile centers via ResizeObserver — ZERO getBoundingClientRect() in RAF!
    let boardLeft = 0;
    let boardTop = 0;
    let tileCenters: { cx: number; cy: number }[] = [];

    const measureTiles = () => {
      const bRect = board.getBoundingClientRect();
      boardLeft = bRect.left;
      boardTop = bRect.top;
      tileCenters = tileRefs.current.map((el) => {
        if (!el) return { cx: 0, cy: 0 };
        const r = el.getBoundingClientRect();
        return {
          cx: r.left - bRect.left + r.width * 0.5,
          cy: r.top - bRect.top + r.height * 0.5,
        };
      });
    };

    measureTiles();
    const ro = new ResizeObserver(measureTiles);
    ro.observe(board);

    let localX = -9999;
    let localY = -9999;
    let inside = false;
    let rafId = 0;
    let prevTime = 0;

    const states = techTiles.map(() => ({ x: 0, y: 0, r: 0 }));

    const startLoop = () => {
      if (!rafId) {
        prevTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onEnter = () => {
      const bRect = board.getBoundingClientRect();
      boardLeft = bRect.left;
      boardTop = bRect.top;
      inside = true;
      startLoop();
    };

    const onMove = (e: PointerEvent) => {
      localX = e.clientX - boardLeft;
      localY = e.clientY - boardTop;
      inside = true;
      startLoop();
    };

    const onLeave = () => {
      inside = false;
      localX = -9999;
      localY = -9999;
      startLoop();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;
      const damp = 1 - Math.exp(-11 * dt);
      let moving = inside;

      tileRefs.current.forEach((el, i) => {
        if (!el) return;
        const center = tileCenters[i];
        let tx = 0;
        let ty = 0;
        let tr = 0;

        if (inside && center) {
          const dx = center.cx - localX;
          const dy = center.cy - localY;
          const dist = Math.hypot(dx, dy);
          const radius = 190;

          if (dist < radius && dist > 1) {
            const force = (1 - dist / radius) * 28;
            tx = (dx / dist) * force;
            ty = (dy / dist) * force;
            tr = (dx / radius) * 5;
          }
        }

        const st = states[i];
        st.x += (tx - st.x) * damp;
        st.y += (ty - st.y) * damp;
        st.r += (tr - st.r) * damp;

        if (
          Math.abs(st.x) > 0.06 ||
          Math.abs(st.y) > 0.06 ||
          Math.abs(st.r) > 0.04
        ) {
          moving = true;
          el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.r.toFixed(2)}deg)`;
        } else if (st.x !== 0 || st.y !== 0 || st.r !== 0) {
          st.x = 0;
          st.y = 0;
          st.r = 0;
          el.style.transform = "translate3d(0, 0, 0)";
        }
      });

      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Sleep completely at 0% CPU when pointer leaves and tiles settle!
        rafId = 0;
      }
    };

    board.addEventListener("pointerenter", onEnter, { passive: true });
    board.addEventListener("pointermove", onMove, { passive: true });
    board.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      board.removeEventListener("pointerenter", onEnter);
      board.removeEventListener("pointermove", onMove);
      board.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const groupTone: Record<string, string> = {
    Backend: "border-plum bg-[#04293A] hover:border-accent hover:bg-accent",
    Frontend: "border-accent/55 bg-[#064663] hover:border-accent hover:bg-accent",
    Mobile: "border-[#0B5D7E] bg-[#083B54] hover:border-accent hover:bg-accent",
    Systems: "border-hairline bg-[#041C32] hover:border-accent hover:bg-accent",
  };

  return (
    <div
      ref={boardRef}
      data-companion-note="CAREFUL... SOMETHING HIDES UNDER THE TILES!"
      className="twilight-grid-bg corner-frame relative overflow-hidden border border-hairline bg-[#021222] p-5 sm:p-8"
      style={{ contain: "layout style" }}
    >
      <TwilightCentipede variant="stack" className="z-[12]" />

      <div className="relative z-[15] mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 font-mono text-[13px] text-muted">
        <span>ARSENAL FIELD // MOVE CURSOR TO PART THE TILES</span>
        <span className="text-accent">12 WEAPONS</span>
      </div>

      <div className="relative z-[15] grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {techTiles.map((tile, idx) => (
          <div
            key={tile.name}
            ref={(el) => {
              tileRefs.current[idx] = el;
            }}
            data-interactive
            className={`group flex min-h-[82px] cursor-default flex-col justify-between border p-4 transition-colors duration-150 will-change-transform ${groupTone[tile.group]}`}
          >
            <span className="font-mono text-[13px] text-muted transition-colors duration-150 group-hover:text-accent-ink/80">
              {tile.group.toUpperCase()}
            </span>
            <span className="font-display text-[16px] font-bold tracking-[-0.02em] text-ink transition-colors duration-150 group-hover:text-accent-ink sm:text-[18px]">
              {tile.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
