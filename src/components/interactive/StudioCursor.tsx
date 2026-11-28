"use client";

import { useEffect, useRef } from "react";

export function StudioCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const sparkLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let locked = false;
    let visible = false;
    let rafId = 0;
    let prevTime = 0;

    const ensureLoop = () => {
      if (!rafId) {
        prevTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, [role='button'], [data-interactive]")
      );
      if (isInteractive !== locked) {
        locked = isInteractive;
        ring.dataset.locked = locked ? "true" : "false";
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ensureLoop();
    };

    const onPointerLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const onPointerDown = (e: PointerEvent) => {
      const layer = sparkLayerRef.current;
      if (!layer) return;
      const angles = [45, 135, 225, 315];
      angles.forEach((deg) => {
        const spark = document.createElement("span");
        spark.style.position = "fixed";
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.width = "8px";
        spark.style.height = "2px";
        spark.style.background = deg % 90 === 45 ? "#ECB365" : "#F3EFE6";
        spark.style.pointerEvents = "none";
        spark.style.transformOrigin = "left center";
        spark.style.transform = `translate(-50%, -50%) rotate(${deg}deg) translateX(4px)`;
        spark.style.transition =
          "transform 240ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease-out";
        layer.appendChild(spark);
        requestAnimationFrame(() => {
          spark.style.transform = `translate(-50%, -50%) rotate(${deg}deg) translateX(22px)`;
          spark.style.opacity = "0";
        });
        window.setTimeout(() => spark.remove(), 260);
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      // True dt-normalized exponential smoothing — crisp 120fps tracking, sleeps cleanly at rest
      const damp = 1 - Math.exp(-16 * dt);
      ringX += (mouseX - ringX) * damp;
      ringY += (mouseY - ringY) * damp;

      const scale = locked ? 1.2 : 1;
      const rot = locked ? 45 : 0;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;

      if (
        Math.abs(mouseX - ringX) > 0.25 ||
        Math.abs(mouseY - ringY) > 0.25
      ) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={sparkLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[65] hidden h-7 w-7 border border-accent opacity-0 transition-opacity duration-200 md:block data-[locked=true]:border-ink"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[66] hidden h-1.5 w-1.5 bg-accent opacity-0 transition-opacity duration-200 md:block"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
