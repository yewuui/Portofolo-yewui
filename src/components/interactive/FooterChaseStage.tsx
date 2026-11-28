"use client";

import { useEffect, useRef } from "react";

export function FooterChaseStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const runnerRef = useRef<HTMLDivElement>(null);
  const chaserRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const runner = runnerRef.current;
    const chaser = chaserRef.current;
    const dust = dustRef.current;
    if (!stage || !runner || !chaser || !dust) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stageWidth = Math.max(360, stage.clientWidth);
    const ro = new ResizeObserver(() => {
      stageWidth = Math.max(360, stage.clientWidth);
    });
    ro.observe(stage);

    let inView = false;
    let dir: 1 | -1 = 1;
    let leadX = -90;
    let pauseSec = 0;
    let clock = 0;
    let prevTime = 0;
    let rafId = 0;

    const tick = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;
      clock += dt * 14.5;

      if (pauseSec > 0) {
        pauseSec -= dt;
      } else {
        const speed = dir === 1 ? 220 : 250; // true px/sec at 60/120/240fps
        leadX += speed * dt * dir;

        const gap = 112;
        const runnerX = dir === 1 ? leadX : leadX - gap;
        const chaserX = dir === 1 ? leadX - gap : leadX;

        const runBounceA = Math.abs(Math.sin(clock * 1.45)) * -7.5;
        const runBounceB = Math.abs(Math.sin(clock * 1.45 + 1.1)) * -6;
        const lean = dir === 1 ? 7 : -7;

        const runnerFlip = dir === 1 ? 1 : -1;
        const chaserFlip = dir === 1 ? 1 : -1;

        runner.style.transform = `translate3d(${runnerX.toFixed(1)}px, ${runBounceA.toFixed(1)}px, 0) scaleX(${runnerFlip}) rotate(${(lean * runnerFlip).toFixed(1)}deg)`;
        chaser.style.transform = `translate3d(${chaserX.toFixed(1)}px, ${runBounceB.toFixed(1)}px, 0) scaleX(${chaserFlip}) rotate(${(lean * chaserFlip * 0.85).toFixed(1)}deg)`;

        const dustX = dir === 1 ? chaserX - 18 : chaserX + 68;
        const dustScale = 0.65 + Math.abs(Math.sin(clock * 2)) * 0.6;
        dust.style.transform = `translate3d(${dustX.toFixed(1)}px, 0, 0) scale(${dustScale.toFixed(2)})`;
        dust.style.opacity = String(0.35 + Math.abs(Math.sin(clock * 2)) * 0.55);

        runner.dataset.chasing = dir === -1 ? "true" : "false";
        chaser.dataset.fleeing = dir === -1 ? "true" : "false";

        if (dir === 1 && leadX > stageWidth + 180) {
          dir = -1;
          leadX = stageWidth + 130;
          pauseSec = 0.9;
        } else if (dir === -1 && leadX < -180) {
          dir = 1;
          leadX = -120;
          pauseSec = 0.9;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !rafId) {
          prevTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(stage);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-full z-20 h-[62px] overflow-hidden select-none"
      style={{ contain: "strict" }}
    >
      <div
        ref={dustRef}
        className="absolute bottom-[3px] left-0 flex items-end gap-1.5 opacity-0 will-change-transform"
      >
        <span className="block h-2 w-2 bg-plum" />
        <span className="block h-1.5 w-1.5 bg-accent" />
        <span className="block h-1 w-1 bg-muted" />
      </div>

      <div
        ref={runnerRef}
        data-chasing="false"
        className="group absolute bottom-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-120px, 0, 0)" }}
      >
        <svg width="56" height="50" viewBox="0 0 56 50" fill="none">
          <g className="opacity-0 transition-opacity duration-150 group-data-[chasing=true]:opacity-100">
            <path d="M36 27 L54 15 L52 21 L38 30 Z" fill="#ECB365" stroke="#F3EFE6" strokeWidth="1" />
          </g>
          <g className="chase-leg-a">
            <rect x="17" y="38" width="4" height="11" fill="#0B5D7E" />
          </g>
          <g className="chase-leg-b">
            <rect x="27" y="38" width="4" height="11" fill="#ECB365" />
          </g>
          <polygon points="14,16 10,4 22,12" fill="#064663" stroke="#ECB365" strokeWidth="1.2" />
          <polygon points="32,16 36,4 24,12" fill="#064663" stroke="#ECB365" strokeWidth="1.2" />
          <polygon
            points="10,15 36,15 40,32 34,40 23,36 12,40 7,30"
            fill="#04293A"
            stroke="#F3EFE6"
            strokeWidth="1.4"
          />
          <polygon points="10,15 23,12 36,15 34,22 12,22" fill="#064663" />
          <rect x="21" y="21" width="6" height="6.5" fill="#F3EFE6" />
          <rect x="24" y="23" width="3" height="3" fill="#ECB365" />
          <rect x="29" y="21" width="6" height="6.5" fill="#F3EFE6" />
          <rect x="32" y="23" width="3" height="3" fill="#ECB365" />
          <rect x="27" y="30" width="5" height="3" fill="#041C32" stroke="#ECB365" strokeWidth="1" />
        </svg>
      </div>

      <div
        ref={chaserRef}
        data-fleeing="false"
        className="group absolute bottom-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-240px, 0, 0)" }}
      >
        <svg width="72" height="46" viewBox="0 0 72 46" fill="none">
          <path d="M12 22 L2 12 L9 18 L4 24 L15 26 Z" fill="#ECB365" />
          <g className="chase-leg-a">
            <path d="M20 33 L14 45 L19 45 L24 34 Z" fill="#064663" stroke="#ECB365" strokeWidth="1" />
            <path d="M46 33 L54 45 L59 45 L50 33 Z" fill="#064663" stroke="#ECB365" strokeWidth="1" />
          </g>
          <g className="chase-leg-b">
            <path d="M26 33 L32 45 L37 45 L30 33 Z" fill="#0B5D7E" />
            <path d="M42 33 L38 45 L43 45 L46 34 Z" fill="#0B5D7E" />
          </g>
          <polygon
            points="12,24 26,15 44,16 58,12 69,20 62,25 68,30 52,33 34,34 15,32"
            fill="#021222"
            stroke="#0B5D7E"
            strokeWidth="1.6"
          />
          <polygon points="22,17 28,8 34,16 40,9 46,16" fill="#064663" stroke="#ECB365" strokeWidth="1.1" />
          <polygon points="52,18 59,19 54,23" fill="#ECB365" />
          <rect x="55" y="19" width="2" height="2" fill="#F3EFE6" />
          <path d="M57 25 L60 28 L63 25 L66 28" stroke="#F3EFE6" strokeWidth="1.4" fill="none" />
          <polygon
            points="49,6 52,12 49,15 46,12"
            fill="#F3EFE6"
            className="opacity-0 transition-opacity duration-150 group-data-[fleeing=true]:opacity-100"
          />
        </svg>
      </div>
    </div>
  );
}
