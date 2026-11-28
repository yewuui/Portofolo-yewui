"use client";

import { useEffect, useRef, useState } from "react";

export interface DragonEventDetail {
  active: boolean;
  phase: "calm" | "approaching" | "overhead" | "passing";
}

export function summonDragonShadow() {
  window.dispatchEvent(new Event("yewu-summon-dragon"));
}

interface FlightRoute {
  name: string;
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  scalePeak: number;
}

// Start & end coordinates extend well beyond viewport so the full ~1140px wingspan + whip tail
// enters nose-first and exits cleanly past the very tail tip without fading mid-air.
const ROUTES: FlightRoute[] = [
  { name: "SE→NW", p0: [1.45, 1.32], p1: [0.46, 0.34], p2: [-0.52, -0.58], scalePeak: 0.30 },
  { name: "SW→NE", p0: [-0.48, 1.34], p1: [0.54, 0.30], p2: [1.52, -0.56], scalePeak: 0.28 },
  { name: "NW→SE", p0: [-0.50, -0.52], p1: [0.52, 0.28], p2: [1.54, 1.38], scalePeak: 0.32 },
  { name: "NE→SW", p0: [1.48, -0.50], p1: [0.48, 0.32], p2: [-0.54, 1.38], scalePeak: 0.30 },
  { name: "W→E", p0: [-0.58, 0.62], p1: [0.50, 0.14], p2: [1.58, 0.44], scalePeak: 0.26 },
  { name: "E→W", p0: [1.58, 0.34], p1: [0.50, 0.72], p2: [-0.58, 0.22], scalePeak: 0.28 },
];

const AUTO_INTERVAL_MS = 60_000;
const TAIL_JOINTS = 11;

export function DragonShadowPass() {
  const dragonRef = useRef<HTMLDivElement>(null);
  const armLeftRef = useRef<SVGGElement>(null);
  const tipLeftRef = useRef<SVGGElement>(null);
  const armRightRef = useRef<SVGGElement>(null);
  const tipRightRef = useRef<SVGGElement>(null);
  const headNeckRef = useRef<SVGGElement>(null);
  const tailBodyRef = useRef<SVGPathElement>(null);
  const tailRidgeRef = useRef<SVGPathElement>(null);
  const tailSpadeRef = useRef<SVGGElement>(null);

  const [phase, setPhase] = useState<DragonEventDetail["phase"]>("calm");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let running = false;
    let rafId = 0;
    let lastRouteIdx = -1;
    let scheduleTimer = 0;
    let rumbleTimer = 0;

    const emitPhase = (next: DragonEventDetail["phase"]) => {
      setPhase(next);
      window.dispatchEvent(
        new CustomEvent<DragonEventDetail>("yewu-dragon-state", {
          detail: { active: next !== "calm", phase: next },
        })
      );
    };

    const pickRoute = (): FlightRoute => {
      let idx = Math.floor(Math.random() * ROUTES.length);
      if (idx === lastRouteIdx) {
        idx =
          (idx + 1 + Math.floor(Math.random() * (ROUTES.length - 1))) %
          ROUTES.length;
      }
      lastRouteIdx = idx;
      return ROUTES[idx];
    };

    const updateOrganicAnatomy = (timeSec: number, turnBias: number) => {
      // 1. Asymmetric aerodynamic wingbeat (powerful smooth downstroke + graceful folded upstroke)
      const beatPhase = timeSec * 4.9;
      const primaryBeat =
        Math.sin(beatPhase) + 0.24 * Math.sin(2 * beatPhase - 0.55);
      // Outer wingtip trails behind the inner shoulder by ~0.58 rad for organic whip-like flex!
      const tipLag =
        Math.sin(beatPhase - 0.62) + 0.22 * Math.sin(2 * (beatPhase - 0.62));

      const armRot = primaryBeat * 13.5;
      const armScaleX = 0.92 + primaryBeat * 0.11;
      const tipRot = tipLag * 14.5;
      const tipScaleX = 0.91 + tipLag * 0.13;

      if (armLeftRef.current) {
        armLeftRef.current.setAttribute(
          "transform",
          `translate(358 296) rotate(${(-armRot).toFixed(2)}) scale(${armScaleX.toFixed(3)} 1) translate(-358 -296)`
        );
      }
      if (tipLeftRef.current) {
        tipLeftRef.current.setAttribute(
          "transform",
          `translate(232 208) rotate(${(-tipRot).toFixed(2)}) scale(${tipScaleX.toFixed(3)} 1) translate(-232 -208)`
        );
      }
      if (armRightRef.current) {
        armRightRef.current.setAttribute(
          "transform",
          `translate(402 296) rotate(${armRot.toFixed(2)}) scale(${armScaleX.toFixed(3)} 1) translate(-402 -296)`
        );
      }
      if (tipRightRef.current) {
        tipRightRef.current.setAttribute(
          "transform",
          `translate(528 208) rotate(${tipRot.toFixed(2)}) scale(${tipScaleX.toFixed(3)} 1) translate(-528 -208)`
        );
      }

      // Subtle living head/neck counter-sway into the turn & downstroke surge
      if (headNeckRef.current) {
        const neckSway = Math.sin(beatPhase - 0.4) * 2.2 + turnBias * 4.5;
        headNeckRef.current.setAttribute(
          "transform",
          `translate(380 264) rotate(${neckSway.toFixed(2)}) translate(-380 -264)`
        );
      }

      // 2. Real fluid traveling sine-wave spine for the long whip tail (11 articulated joints)
      const tailPoints: { x: number; y: number; halfW: number }[] = [];
      const baseY = 382;
      const stepY = 36.5;

      for (let i = 0; i < TAIL_JOINTS; i++) {
        const frac = i / (TAIL_JOINTS - 1); // 0 at hips -> 1 at spade tip
        // Progressive wave amplitude: anchored smoothly at hip, whipping fluidly toward tip
        const amp = Math.pow(frac, 1.45) * 64;
        const wave =
          Math.sin(timeSec * 4.4 - i * 0.56) * amp +
          Math.sin(timeSec * 2.2 - i * 0.3) * (frac * 14) -
          turnBias * frac * frac * 55;
        const x = 380 + wave;
        const y = baseY + i * stepY - Math.abs(wave) * 0.12;
        // Sleek natural taper from 9.5px half-width at hip down to 1.8px at whip tip
        const halfW = 9.5 * Math.pow(1 - frac, 1.25) + 1.8;
        tailPoints.push({ x, y, halfW });
      }

      const leftPts: string[] = [];
      const rightPts: string[] = [];
      const ridgePts: string[] = [];

      for (let i = 0; i < TAIL_JOINTS; i++) {
        const p = tailPoints[i];
        const prev = tailPoints[Math.max(0, i - 1)];
        const next = tailPoints[Math.min(TAIL_JOINTS - 1, i + 1)];
        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const len = Math.hypot(tx, ty) || 1;
        // Normal perpendicular to spine
        const nx = -ty / len;
        const ny = tx / len;

        const lx = p.x + nx * p.halfW;
        const ly = p.y + ny * p.halfW;
        const rx = p.x - nx * p.halfW;
        const ry = p.y - ny * p.halfW;

        leftPts.push(`${lx.toFixed(1)},${ly.toFixed(1)}`);
        rightPts.unshift(`${rx.toFixed(1)},${ry.toFixed(1)}`);
        ridgePts.push(`${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      }

      if (tailBodyRef.current) {
        tailBodyRef.current.setAttribute(
          "d",
          `M${leftPts.join(" L")} L${rightPts.join(" L")} Z`
        );
      }
      if (tailRidgeRef.current) {
        tailRidgeRef.current.setAttribute("d", ridgePts.join(" "));
      }

      // Align sharp crimson blade spade exactly to the flowing tail-tip tangent!
      if (tailSpadeRef.current) {
        const tip = tailPoints[TAIL_JOINTS - 1];
        const prev = tailPoints[TAIL_JOINTS - 2];
        const tipDeg =
          (Math.atan2(tip.y - prev.y, tip.x - prev.x) * 180) / Math.PI - 90;
        tailSpadeRef.current.setAttribute(
          "transform",
          `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${tipDeg.toFixed(2)})`
        );
      }
    };

    const scheduleNext = (delayMs: number) => {
      window.clearTimeout(scheduleTimer);
      scheduleTimer = window.setTimeout(triggerFlight, delayMs);
    };

    const triggerFlight = () => {
      if (running) return;
      const el = dragonRef.current;
      if (!el) return;

      window.clearTimeout(scheduleTimer);
      running = true;
      emitPhase("approaching");

      const route = pickRoute();
      const duration = 6400;
      const startTime = performance.now();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const x0 = route.p0[0] * vw;
      const y0 = route.p0[1] * vh;
      const x1 = route.p1[0] * vw;
      const y1 = route.p1[1] * vh;
      const x2 = route.p2[0] * vw;
      const y2 = route.p2[1] * vh;

      let overheadFired = false;
      let passingFired = false;
      let prevHeading: number | null = null;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Very gentle smooth cruise easing (nearly constant majestic glide, soft edges)
        const u = t + Math.sin(t * Math.PI * 2) * -0.025;
        const clampedU = Math.max(0, Math.min(1, u));
        const inv = 1 - clampedU;

        const bx =
          inv * inv * x0 + 2 * inv * clampedU * x1 + clampedU * clampedU * x2;
        const by =
          inv * inv * y0 + 2 * inv * clampedU * y1 + clampedU * clampedU * y2;

        // Exact Bezier tangent heading
        const dx = 2 * inv * (x1 - x0) + 2 * clampedU * (x2 - x1);
        const dy = 2 * inv * (y1 - y0) + 2 * clampedU * (y2 - y1);
        const headingDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

        const turnDelta =
          prevHeading !== null
            ? Math.max(-1, Math.min(1, (headingDeg - prevHeading) * 2.2))
            : 0;
        prevHeading = headingDeg;

        const timeSec = elapsed * 0.001;
        // Subtle aerodynamic altitude surge on each wing downstroke
        const downstrokeLift = Math.sin(timeSec * 4.9 - 0.5) * 0.026;
        const scale =
          0.86 + Math.sin(t * Math.PI) * route.scalePeak + downstrokeLift;

        updateOrganicAnatomy(timeSec, turnDelta);

        el.style.opacity = "1";
        el.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${headingDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

        if (!overheadFired && t >= 0.24) {
          overheadFired = true;
          emitPhase("overhead");
          document.documentElement.setAttribute("data-boss-rumble", "on");
          window.clearTimeout(rumbleTimer);
          rumbleTimer = window.setTimeout(() => {
            document.documentElement.removeAttribute("data-boss-rumble");
          }, 680);
        }

        if (!passingFired && t >= 0.72) {
          passingFired = true;
          emitPhase("passing");
        }

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          el.style.opacity = "0";
          running = false;
          emitPhase("calm");
          scheduleNext(AUTO_INTERVAL_MS);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const onManualSummon = () => {
      window.clearTimeout(scheduleTimer);
      triggerFlight();
    };

    window.addEventListener("yewu-summon-dragon", onManualSummon);
    scheduleNext(2800);

    return () => {
      window.removeEventListener("yewu-summon-dragon", onManualSummon);
      window.clearTimeout(scheduleTimer);
      window.clearTimeout(rumbleTimer);
      cancelAnimationFrame(rafId);
      document.documentElement.removeAttribute("data-boss-rumble");
    };
  }, []);

  const isAlert = phase === "approaching" || phase === "overhead";

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[18] transition-opacity duration-700 ${
          phase === "overhead"
            ? "opacity-100"
            : phase === "approaching"
              ? "opacity-55"
              : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 74% 60% at 50% 45%, rgba(2, 14, 26, 0.14) 0%, rgba(2, 14, 26, 0.62) 66%, rgba(236, 179, 101, 0.18) 100%)",
        }}
      />

      <div
        aria-live="polite"
        className={`pointer-events-none fixed top-[74px] left-1/2 z-30 -translate-x-1/2 transition-all duration-300 ${
          isAlert ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 border border-accent bg-deep/95 px-4 py-1.5 font-mono text-[13px] tracking-[0.14em] text-ink">
          <span>APEX WYVERN OVERHEAD</span>
        </div>
      </div>

      {/* Procedural 2-stage wingbeat + 11-joint liquid sine-wave tail Apex Wyvern (zero heavy CSS blur/drop-shadow rasterization for locked 120fps) */}
      <div
        ref={dragonRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[19] opacity-0 will-change-transform"
      >
        <svg
          width="1100"
          height="1160"
          viewBox="0 0 760 800"
          fill="none"
          className="h-auto w-[720px] sm:w-[920px] lg:w-[1140px]"
        >
          {/* LEFT WING — Articulated Shoulder Arm + Phase-Lagged Flexible Wingtip */}
          <g ref={armLeftRef}>
            {/* Inner wing shoulder & membrane */}
            <path
              d="M358 292 C326 264 286 232 232 208 L262 356 C280 332 308 320 336 334 C345 322 352 318 360 326 Z"
              fill="#02101D"
              stroke="#064663"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
            <path
              d="M356 296 L232 208 M298 256 L334 330"
              stroke="#0B5D7E"
              strokeWidth="1.5"
              strokeOpacity="0.78"
            />

            {/* Outer flexible wingtip + wrist claws (trails smoothly behind shoulder beat!) */}
            <g ref={tipLeftRef}>
              <path
                d="M236 210
                   L222 174 L226 200 L206 182 L214 206
                   C162 198 98 218 22 280
                   C62 288 86 318 76 364
                   C108 336 146 336 172 378
                   C194 342 230 332 264 360 Z"
                fill="#02101D"
                stroke="#064663"
                strokeWidth="1.6"
                strokeOpacity="0.85"
              />
              <path
                d="M232 208 L26 278 M232 208 L78 358 M232 208 L172 372 M232 208 L260 356"
                stroke="#0B5D7E"
                strokeWidth="1.4"
                strokeOpacity="0.78"
              />
              <path
                d="M232 208 L138 232 M232 208 L128 296"
                stroke="#ECB365"
                strokeWidth="1"
                strokeOpacity="0.52"
              />
            </g>
          </g>

          {/* RIGHT WING — Exact mirrored 2-stage articulated wing */}
          <g ref={armRightRef}>
            <path
              d="M402 292 C434 264 474 232 528 208 L498 356 C480 332 452 320 424 334 C415 322 408 318 400 326 Z"
              fill="#02101D"
              stroke="#064663"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
            <path
              d="M404 296 L528 208 M462 256 L426 330"
              stroke="#0B5D7E"
              strokeWidth="1.5"
              strokeOpacity="0.78"
            />

            <g ref={tipRightRef}>
              <path
                d="M524 210
                   L538 174 L534 200 L554 182 L546 206
                   C598 198 662 218 738 280
                   C698 288 674 318 684 364
                   C652 336 614 336 588 378
                   C566 342 530 332 496 360 Z"
                fill="#02101D"
                stroke="#064663"
                strokeWidth="1.6"
                strokeOpacity="0.85"
              />
              <path
                d="M528 208 L734 278 M528 208 L682 358 M528 208 L588 372 M528 208 L500 356"
                stroke="#0B5D7E"
                strokeWidth="1.4"
                strokeOpacity="0.78"
              />
              <path
                d="M528 208 L622 232 M528 208 L632 296"
                stroke="#ECB365"
                strokeWidth="1"
                strokeOpacity="0.52"
              />
            </g>
          </g>

          {/* DYNAMIC PROCEDURAL FLUID SINE-WAVE WHIP TAIL */}
          <path
            ref={tailBodyRef}
            d="M371,382 L378,748 L382,748 L389,382 Z"
            fill="#02101D"
            stroke="#064663"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <path
            ref={tailRidgeRef}
            d="M380 382 L380 748"
            fill="none"
            stroke="#0B5D7E"
            strokeWidth="1.5"
            strokeOpacity="0.78"
          />
          <g ref={tailSpadeRef} transform="translate(380 748)">
            <polygon
              points="0,-2 -13,16 -4,14 0,32 4,14 13,16"
              fill="#02101D"
              stroke="#ECB365"
              strokeWidth="1.5"
            />
            <polygon points="0,2 -5,14 0,24 5,14" fill="#ECB365" fillOpacity="0.88" />
          </g>

          {/* SLEEK ARMORED TORSO & TUCKED RAPTOR HIND TALONS */}
          <path
            d="M362 252
               C348 294 348 344 358 374
               L346 402 L357 394 L350 436 L359 440 L365 404
               L372 390 L388 390
               L395 404 L401 440 L410 436 L403 394 L414 402 L402 374
               C412 344 412 294 398 252 Z"
            fill="#02101D"
            stroke="#0B5D7E"
            strokeWidth="1.8"
            strokeOpacity="0.88"
          />
          <polygon points="380,264 388,284 380,318 372,284" fill="#064663" fillOpacity="0.9" />
          <polygon points="380,274 384,288 380,304 376,288" fill="#ECB365" fillOpacity="0.92" />
          <path
            d="M380 264 L380 386"
            stroke="#ECB365"
            strokeWidth="1.8"
            strokeDasharray="6 7"
            strokeOpacity="0.85"
          />

          {/* ARTICULATED PREDATORY NECK, ROYAL CROWN HORNS & HEAD */}
          <g ref={headNeckRef}>
            <path
              d="M380 84
                 L368 124 L358 140 L370 138
                 L350 162 L368 152
                 C372 192 368 232 358 264
                 L402 264
                 C392 232 388 192 392 152
                 L410 162 L390 138
                 L402 140 L392 124 Z"
              fill="#02101D"
              stroke="#0B5D7E"
              strokeWidth="1.8"
              strokeOpacity="0.88"
            />
            <path
              d="M372 134 L344 174 L366 156 M388 134 L416 174 L394 156"
              fill="#02101D"
              stroke="#ECB365"
              strokeWidth="1.4"
              strokeOpacity="0.88"
            />
            <path
              d="M380 144 L380 264"
              stroke="#ECB365"
              strokeWidth="1.6"
              strokeDasharray="5 6"
              strokeOpacity="0.82"
            />
            <polygon points="373,112 377,120 371,122" fill="#ECB365" />
            <polygon points="387,112 383,120 389,122" fill="#ECB365" />
            <rect x="373.5" y="116" width="2" height="2" fill="#F3EFE6" />
            <rect x="384.5" y="116" width="2" height="2" fill="#F3EFE6" />
          </g>
        </svg>
      </div>
    </>
  );
}
