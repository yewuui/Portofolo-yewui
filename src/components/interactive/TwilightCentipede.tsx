"use client";

import { useEffect, useRef } from "react";

interface TwilightCentipedeProps {
  variant: "work" | "stack";
  className?: string;
}

const SEGMENT_COUNT = 22;
type StealthState = "hidden" | "peeking" | "crossing";

export function TwilightCentipede({
  variant,
  className = "",
}: TwilightCentipedeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const segRefs = useRef<(SVGGElement | null)[]>([]);
  const legLeftRefs = useRef<(SVGPathElement | null)[]>([]);
  const legRightRefs = useRef<(SVGPathElement | null)[]>([]);
  const headRef = useRef<SVGGElement>(null);
  const antLeftRef = useRef<SVGPathElement>(null);
  const antRightRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    if (!container || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const segSpacing = variant === "work" ? 32 : 25;
    const segments = Array.from({ length: SEGMENT_COUNT }, (_, i) => ({
      x: -220 - i * segSpacing,
      y: 180,
      angle: 0,
    }));

    // Cached dimensions via ResizeObserver + visibility via IntersectionObserver — ZERO layout reflow per frame!
    let w = Math.max(360, container.clientWidth);
    let h = Math.max(260, container.clientHeight);
    let contLeft = 0;
    let contTop = 0;
    let inView = false;

    const syncBox = () => {
      w = Math.max(360, container.clientWidth);
      h = Math.max(260, container.clientHeight);
      svg.setAttribute("viewBox", `0 0 ${Math.round(w)} ${Math.round(h)}`);
    };
    syncBox();

    const ro = new ResizeObserver(syncBox);
    ro.observe(container);

    let mouseX = -9999;
    let mouseY = -9999;
    let mouseInside = false;

    let state: StealthState = "peeking";
    let stateSec = variant === "work" ? 1.5 : 2.3;
    let clock = 0;
    let rafId = 0;
    let prevTime = 0;

    let pathProgress = 0;
    let fromX = 0;
    let fromY = 0;
    let midX = 0;
    let midY = 0;
    let toX = 0;
    let toY = 0;
    let exitAngle = 0;
    let hasEnteredView = false;

    const pickNewGapRoute = () => {
      const holes =
        variant === "work"
          ? [
              { x: -130, y: h * 0.24 },
              { x: -130, y: h * 0.78 },
              { x: w + 130, y: h * 0.28 },
              { x: w + 130, y: h * 0.76 },
              { x: w * 0.28, y: -120 },
              { x: w * 0.72, y: h + 120 },
            ]
          : [
              { x: -110, y: h * 0.32 },
              { x: -110, y: h * 0.72 },
              { x: w + 110, y: h * 0.34 },
              { x: w + 110, y: h * 0.7 },
              { x: w * 0.5, y: -105 },
              { x: w * 0.5, y: h + 105 },
            ];

      const startIdx = Math.floor(Math.random() * holes.length);
      let endIdx = Math.floor(Math.random() * holes.length);
      if (endIdx === startIdx) endIdx = (startIdx + 2) % holes.length;

      const start = holes[startIdx];
      const end = holes[endIdx];

      fromX = start.x;
      fromY = start.y;
      toX = end.x;
      toY = end.y;
      midX = w * (0.28 + Math.random() * 0.44);
      midY = h * (0.28 + Math.random() * 0.44);
      exitAngle = Math.atan2(toY - midY, toX - midX);

      const initAngle = Math.atan2(midY - fromY, midX - fromX);
      for (let i = 0; i < SEGMENT_COUNT; i++) {
        segments[i].x = fromX - Math.cos(initAngle) * i * segSpacing;
        segments[i].y = fromY - Math.sin(initAngle) * i * segSpacing;
        segments[i].angle = initAngle;
      }
      pathProgress = 0;
      hasEnteredView = false;
    };

    pickNewGapRoute();

    const onPointerMove = (e: PointerEvent) => {
      if (!inView) return;
      const r = container.getBoundingClientRect();
      contLeft = r.left;
      contTop = r.top;
      if (
        e.clientX >= contLeft &&
        e.clientX <= contLeft + w &&
        e.clientY >= contTop &&
        e.clientY <= contTop + h
      ) {
        mouseX = e.clientX - contLeft;
        mouseY = e.clientY - contTop;
        mouseInside = true;
      } else {
        mouseInside = false;
      }
    };

    const tick = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      // Frame-rate independent clock (identical speed at 60Hz, 120Hz, 144Hz, 240Hz)
      clock += dt * 1.08;
      const head = segments[0];

      if (state === "hidden") {
        svg.style.opacity = "0";
        stateSec -= dt;
        if (stateSec <= 0) {
          pickNewGapRoute();
          state = "peeking";
          stateSec = 1.4 + Math.random() * 1.1;
        }
      } else if (state === "peeking") {
        svg.style.opacity = "1";
        const peekTargetX = fromX + (midX - fromX) * 0.25;
        const peekTargetY = fromY + (midY - fromY) * 0.25;
        const sway = Math.sin(clock * 4) * 8;
        const damp = 1 - Math.exp(-3.2 * dt);
        head.x += (peekTargetX - head.x) * damp;
        head.y += (peekTargetY + sway - head.y) * damp;
        head.angle =
          Math.atan2(midY - fromY, midX - fromX) +
          Math.sin(clock * 3.5) * 0.16;

        stateSec -= dt;
        if (stateSec <= 0) {
          state = "crossing";
          pathProgress = 0.16;
        }
      } else if (state === "crossing") {
        svg.style.opacity = "1";
        pathProgress += (variant === "work" ? 0.24 : 0.29) * dt;

        let targetX: number;
        let targetY: number;

        if (pathProgress <= 1) {
          const u = pathProgress;
          const inv = 1 - u;
          const bx = inv * inv * fromX + 2 * inv * u * midX + u * u * toX;
          const by = inv * inv * fromY + 2 * inv * u * midY + u * u * toY;
          const perpAngle = head.angle + Math.PI / 2;
          targetX = bx + Math.cos(perpAngle) * Math.sin(clock * 4.5) * 26;
          targetY = by + Math.sin(perpAngle) * Math.sin(clock * 4.5) * 26;
        } else {
          const extraDist = (pathProgress - 1) * 1400;
          targetX = toX + Math.cos(exitAngle) * extraDist;
          targetY = toY + Math.sin(exitAngle) * extraDist;
        }

        let dx = targetX - head.x;
        let dy = targetY - head.y;

        if (mouseInside && pathProgress < 0.92) {
          const dxm = head.x - mouseX;
          const dym = head.y - mouseY;
          const distM = Math.hypot(dxm, dym);
          if (distM < 130 && distM > 1) {
            const push = ((130 - distM) / 130) * 62;
            dx += (dxm / distM) * push;
            dy += (dym / distM) * push;
          }
        }

        const stepLen = Math.hypot(dx, dy);
        const maxStep = (variant === "work" ? 390 : 330) * dt;
        const scale = stepLen > maxStep ? maxStep / stepLen : 1;
        head.x += dx * scale;
        head.y += dy * scale;
        if (stepLen > 0.1) {
          head.angle = Math.atan2(dy, dx);
        }

        if (head.x > 0 && head.x < w && head.y > 0 && head.y < h) {
          hasEnteredView = true;
        }

        const tail = segments[SEGMENT_COUNT - 1];
        const tailClearMargin = 95;
        const tailFullyExited =
          pathProgress > 1.02 &&
          hasEnteredView &&
          (tail.x < -tailClearMargin ||
            tail.x > w + tailClearMargin ||
            tail.y < -tailClearMargin ||
            tail.y > h + tailClearMargin);

        if (tailFullyExited || pathProgress > 3.6) {
          state = "hidden";
          svg.style.opacity = "0";
          stateSec = 4.2 + Math.random() * 4.0;
        }
      }

      // Skip SVG DOM updates while completely hidden!
      if (state !== "hidden") {
        for (let i = 1; i < SEGMENT_COUNT; i++) {
          const prev = segments[i - 1];
          const cur = segments[i];
          const dx = prev.x - cur.x;
          const dy = prev.y - cur.y;
          const angle = Math.atan2(dy, dx);
          cur.angle = angle;
          cur.x = prev.x - Math.cos(angle) * segSpacing;
          cur.y = prev.y - Math.sin(angle) * segSpacing;
        }

        if (headRef.current) {
          const deg = (head.angle * 180) / Math.PI;
          headRef.current.setAttribute(
            "transform",
            `translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${deg.toFixed(1)})`
          );
        }
        const antSpeed = state === "peeking" ? 9 : 6.5;
        const waveA = Math.sin(clock * antSpeed) * 14;
        const waveB = Math.cos(clock * antSpeed) * 14;
        if (antLeftRef.current) {
          antLeftRef.current.setAttribute(
            "d",
            `M 18 -8 Q 38 ${(-22 + waveA).toFixed(1)} 60 ${(-28 + waveA * 1.4).toFixed(1)}`
          );
        }
        if (antRightRef.current) {
          antRightRef.current.setAttribute(
            "d",
            `M 18 8 Q 38 ${(22 + waveB).toFixed(1)} 60 ${(28 + waveB * 1.4).toFixed(1)}`
          );
        }

        for (let i = 1; i < SEGMENT_COUNT; i++) {
          const seg = segments[i];
          const g = segRefs.current[i];
          if (g) {
            const deg = (seg.angle * 180) / Math.PI;
            const taper =
              i > SEGMENT_COUNT - 6
                ? 1 - (i - (SEGMENT_COUNT - 6)) * 0.12
                : 1;
            g.setAttribute(
              "transform",
              `translate(${seg.x.toFixed(1)}, ${seg.y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(${taper.toFixed(2)})`
            );
          }

          const phase = clock * 11 - i * 0.62;
          const legAmp = state === "crossing" ? 12 : 4;
          const reachBase = variant === "work" ? 30 : 24;
          const swingL = Math.sin(phase) * legAmp;
          const reachL = reachBase + Math.cos(phase) * 6;
          const swingR = Math.sin(phase + Math.PI) * legAmp;
          const reachR = reachBase + Math.cos(phase + Math.PI) * 6;

          const lPath = legLeftRefs.current[i];
          if (lPath) {
            lPath.setAttribute(
              "d",
              `M 0 -11 L ${(swingL * 0.5).toFixed(1)} ${(-reachL * 0.62).toFixed(1)} L ${swingL.toFixed(1)} ${(-reachL).toFixed(1)}`
            );
          }
          const rPath = legRightRefs.current[i];
          if (rPath) {
            rPath.setAttribute(
              "d",
              `M 0 11 L ${(swingR * 0.5).toFixed(1)} ${(reachR * 0.62).toFixed(1)} L ${swingR.toFixed(1)} ${(reachR).toFixed(1)}`
            );
          }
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
      { rootMargin: "180px" }
    );
    io.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      io.disconnect();
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [variant]);

  const s = variant === "work" ? 1.65 : 1.32;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ contain: "strict" }}
    >
      {/* Zero heavy CSS drop-shadow filter — crisp high-contrast twilight SVG at locked 120fps */}
      <svg ref={svgRef} className="h-full w-full">
        {Array.from({ length: SEGMENT_COUNT - 1 }, (_, idx) => {
          const i = SEGMENT_COUNT - 1 - idx;
          const isTail = i === SEGMENT_COUNT - 1;
          const isNode = i % 3 === 0;
          return (
            <g
              key={i}
              ref={(el) => {
                segRefs.current[i] = el;
              }}
            >
              <path
                ref={(el) => {
                  legLeftRefs.current[i] = el;
                }}
                d="M 0 -11 L 0 -22 L -5 -30"
                fill="none"
                stroke="#ECB365"
                strokeWidth={2.2 * (s / 1.4)}
                strokeLinecap="square"
              />
              <path
                ref={(el) => {
                  legRightRefs.current[i] = el;
                }}
                d="M 0 11 L 0 22 L 5 30"
                fill="none"
                stroke="#ECB365"
                strokeWidth={2.2 * (s / 1.4)}
                strokeLinecap="square"
              />

              <polygon
                points={`${12 * s},0 ${5 * s},${-10 * s} ${-11 * s},${-8 * s} ${-14 * s},0 ${-11 * s},${8 * s} ${5 * s},${10 * s}`}
                fill={i % 2 === 0 ? "#04293A" : "#064663"}
                stroke="#0B5D7E"
                strokeWidth="1.8"
              />
              <polygon
                points={`${8 * s},0 ${1 * s},${-5 * s} ${-9 * s},0 ${1 * s},${5 * s}`}
                fill={isNode ? "#ECB365" : "#021222"}
              />

              {isTail && (
                <path
                  d={`M ${-12 * s} ${-5 * s} L ${-28 * s} ${-14 * s} M ${-12 * s} ${5 * s} L ${-28 * s} ${14 * s}`}
                  stroke="#ECB365"
                  strokeWidth="2.8"
                  strokeLinecap="square"
                />
              )}
            </g>
          );
        })}

        <g ref={headRef}>
          <path
            ref={antLeftRef}
            d="M 18 -8 Q 38 -22 60 -28"
            fill="none"
            stroke="#ECB365"
            strokeWidth="2.2"
          />
          <path
            ref={antRightRef}
            d="M 18 8 Q 38 22 60 28"
            fill="none"
            stroke="#ECB365"
            strokeWidth="2.2"
          />
          <path
            d={`M ${12 * s} ${-7 * s} L ${26 * s} ${-11 * s} L ${21 * s} ${-3 * s} M ${12 * s} ${7 * s} L ${26 * s} ${11 * s} L ${21 * s} ${3 * s}`}
            fill="none"
            stroke="#F3EFE6"
            strokeWidth="2.6"
          />
          <polygon
            points={`${18 * s},0 ${8 * s},${-12 * s} ${-11 * s},${-10 * s} ${-14 * s},0 ${-11 * s},${10 * s} ${8 * s},${12 * s}`}
            fill="#021222"
            stroke="#ECB365"
            strokeWidth="2.2"
          />
          <polygon
            points={`${9 * s},0 ${1 * s},${-6 * s} ${-7 * s},0 ${1 * s},${6 * s}`}
            fill="#064663"
          />
          <rect x={5 * s} y={-8.5 * s} width={4.5 * s} height={3.5 * s} fill="#ECB365" />
          <rect x={5 * s} y={5 * s} width={4.5 * s} height={3.5 * s} fill="#ECB365" />
          <rect x={7 * s} y={-8 * s} width={1.8 * s} height={1.8 * s} fill="#F3EFE6" />
          <rect x={7 * s} y={5.5 * s} width={1.8 * s} height={1.8 * s} fill="#F3EFE6" />
        </g>
      </svg>
    </div>
  );
}
