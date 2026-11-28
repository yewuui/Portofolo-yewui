"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { subscribeScroll } from "@/components/layout/ThemeProvider";
import type { DragonEventDetail } from "@/components/interactive/DragonShadowPass";
import { summonDragonShadow } from "@/components/interactive/DragonShadowPass";

const QUIPS = [
  "HEY! I'M YOUR GUIDE",
  "CHECK OUT #WORK ↓",
  "TRY PRESSING ⌘K!",
  "WATCH THE GAPS... KELABANG!",
  "DOUBLE-CLICK ME FOR A BOSS!",
];

const PANIC_QUIPS = [
  "AAAH!! WYVERN!!",
  "RUN!! BOSS OVERHEAD!!",
  "HUGE SHADOW ABOVE US!!",
  "DUCK!! IT'S RIGHT THERE!!",
];

export function YewuCompanion() {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<SVGSVGElement>(null);
  const leftPupilRef = useRef<SVGGElement>(null);
  const rightPupilRef = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGPathElement>(null);

  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [bubbleAlign, setBubbleAlign] = useState<"left" | "right">("right");
  const [bubblePlacement, setBubblePlacement] = useState<"above" | "below">("above");
  const [quipCounter, setQuipCounter] = useState(0);
  const [hop, setHop] = useState(false);
  const [excited, setExcited] = useState(false);
  const [panicking, setPanicking] = useState(false);

  const panicRef = useRef(false);
  const lastHoveredLabelRef = useRef<string | null>(null);

  // Listen to Wyvern Boss Sweeps for full panic mode
  useEffect(() => {
    let recoveryTimer = 0;

    const onDragon = (event: Event) => {
      const detail = (event as CustomEvent<DragonEventDetail>).detail;
      if (!detail) return;

      if (detail.phase === "approaching" || detail.phase === "overhead") {
        window.clearTimeout(recoveryTimer);
        panicRef.current = true;
        setPanicking(true);
        const line =
          PANIC_QUIPS[Math.floor(Math.random() * PANIC_QUIPS.length)];
        setBubbleText(line);
      } else if (detail.phase === "passing") {
        panicRef.current = false;
        setPanicking(false);
        setBubbleText("PHEW... WE SURVIVED.");
        recoveryTimer = window.setTimeout(() => setBubbleText(null), 1900);
      } else if (detail.phase === "calm") {
        panicRef.current = false;
        setPanicking(false);
      }
    };

    window.addEventListener("yewu-dragon-state", onDragon);
    return () => {
      window.removeEventListener("yewu-dragon-state", onDragon);
      window.clearTimeout(recoveryTimer);
    };
  }, []);

  // Free-roaming tour-guide physics + 120fps mouse eye tracking + contextual curiosity
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.45;
    let scrollProgress = 0;
    let scrollVelocity = 0;

    // Start in open upper-right Hero sky on desktop (clear of bottom CTAs) or lower-right safe zone on mobile
    const initDesktop = window.innerWidth >= 1024;
    let curX = Math.max(24, window.innerWidth - (initDesktop ? 152 : 96));
    let curY = initDesktop
      ? Math.max(136, window.innerHeight * 0.16)
      : Math.max(96, window.innerHeight - 104);
    let vx = 0;
    let curTilt = 0;
    let curEyeLX = 0;
    let curEyeLY = 0;
    let curEyeRX = 0;
    let curEyeRY = 0;
    let wanderClock = 0;
    let rafId = 0;
    let prevTime = performance.now();
    let contextCooldown = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, [role='button'], [data-interactive], [data-companion-note]"
      ) as HTMLElement | null;

      const isInteractive = Boolean(interactiveEl);
      setExcited((prev) => (prev === isInteractive ? prev : isInteractive));

      const note = interactiveEl?.getAttribute("data-companion-note");
      if (
        note &&
        !panicRef.current &&
        note !== lastHoveredLabelRef.current &&
        performance.now() > contextCooldown
      ) {
        lastHoveredLabelRef.current = note;
        contextCooldown = performance.now() + 2600;
        setBubbleText(note);
      }
    };

    const unsubScroll = subscribeScroll((detail) => {
      scrollProgress = detail.progress;
      scrollVelocity = detail.velocity;
    });

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isDesktop = vw >= 1024;
      const compW = isDesktop ? 108 : 74;
      const compH = isDesktop ? 114 : 78;
      const marginX = isDesktop ? 28 : 14;
      const minY = 84;
      const maxY = vh - compH - 22;

      wanderClock += dt * 0.95;
      scrollVelocity *= Math.exp(-7 * dt);
      const isPanic = panicRef.current;

      let targetX: number;
      let targetY: number;

      if (!isDesktop) {
        targetX = vw - compW - marginX + Math.sin(wanderClock * 1.1) * 10;
        targetY = maxY - scrollProgress * Math.min(120, vh * 0.16);
      } else if (isPanic) {
        targetX = vw - compW - 44 + Math.sin(wanderClock * 8) * 30;
        targetY =
          scrollProgress < 0.2
            ? Math.max(minY + 52, vh * 0.165) + Math.cos(wanderClock * 10) * 14
            : maxY - 14 + Math.cos(wanderClock * 10) * 16;
      } else {
        const chapterAnchorX =
          scrollProgress < 0.2
            ? vw - compW - 42
            : scrollProgress < 0.56
              ? 24
              : vw - compW - 30;

        const chapterAnchorY =
          scrollProgress < 0.2
            ? Math.max(minY + 52, vh * 0.16)
            : scrollProgress < 0.56
              ? minY + 26
              : scrollProgress < 0.84
                ? vh * 0.48
                : maxY - 18;

        const driftX = Math.sin(wanderClock * 0.9) * (scrollProgress < 0.2 ? 14 : 20);
        const driftY = Math.cos(wanderClock * 1.35) * (scrollProgress < 0.2 ? 12 : 22);

        targetX = chapterAnchorX * 0.88 + (pointerX - compW * 0.5) * 0.12 + driftX;
        targetY =
          scrollProgress < 0.2
            ? chapterAnchorY + driftY
            : chapterAnchorY * 0.84 + (pointerY - compH * 0.5) * 0.16 + driftY;

        const dxCursor = targetX + compW * 0.5 - pointerX;
        const dyCursor = targetY + compH * 0.5 - pointerY;
        const distCursor = Math.hypot(dxCursor, dyCursor);
        const safeRadius = 145;
        if (distCursor < safeRadius && distCursor > 1) {
          const push = safeRadius - distCursor;
          targetX += (dxCursor / distCursor) * push;
          targetY += (dyCursor / distCursor) * push;
        }
      }

      targetX = Math.max(marginX, Math.min(vw - compW - marginX, targetX));
      targetY = Math.max(minY, Math.min(maxY, targetY));

      const prevX = curX;
      // Frame-rate independent exponential damping for locked 120fps motion
      const posDamp = 1 - Math.exp(-(isPanic ? 12 : 4.8) * dt);
      curX += (targetX - curX) * posDamp;
      curY += (targetY - curY) * posDamp;
      vx = (curX - prevX) / Math.max(0.008, dt);

      const nextAlign: "left" | "right" = curX > vw * 0.5 ? "right" : "left";
      setBubbleAlign((prev) => (prev === nextAlign ? prev : nextAlign));
      const nextPlacement: "above" | "below" = curY < 190 ? "below" : "above";
      setBubblePlacement((prev) => (prev === nextPlacement ? prev : nextPlacement));

      const targetTilt = isPanic
        ? Math.sin(now * 0.055) * 11
        : Math.max(-14, Math.min(14, vx * 0.022 + scrollVelocity * 0.22));
      curTilt += (targetTilt - curTilt) * (1 - Math.exp(-12 * dt));

      if (!reducedMotion) {
        const jx = isPanic ? (Math.random() - 0.5) * 5.5 : 0;
        const jy = isPanic ? (Math.random() - 0.5) * 4.5 : 0;
        wrapper.style.transform = `translate3d(${(curX + jx).toFixed(1)}px, ${(curY + jy).toFixed(1)}px, 0)`;

        if (bodyRef.current) {
          bodyRef.current.style.transform = `rotate(${curTilt.toFixed(2)}deg)`;
        }
        if (tailRef.current) {
          tailRef.current.style.transform = `rotate(${(-curTilt * 1.4).toFixed(2)}deg)`;
        }
      } else {
        wrapper.style.transform = `translate3d(${(vw - compW - marginX).toFixed(0)}px, ${maxY.toFixed(0)}px, 0)`;
      }

      const leftEyeCenterX = curX + compW * 0.37;
      const leftEyeCenterY = curY + compH * 0.48;
      const rightEyeCenterX = curX + compW * 0.63;
      const rightEyeCenterY = curY + compH * 0.48;

      const lookX = isPanic ? vw * 0.46 : pointerX;
      const lookY = isPanic ? 20 : pointerY;
      const maxRadius = isPanic ? 5.0 : 4.5;

      const angleL = Math.atan2(lookY - leftEyeCenterY, lookX - leftEyeCenterX);
      const distL = isPanic
        ? maxRadius
        : Math.min(
            maxRadius,
            Math.hypot(lookX - leftEyeCenterX, lookY - leftEyeCenterY) / 36
          );
      const jitterL = isPanic ? (Math.random() - 0.5) * 2.2 : 0;

      const angleR = Math.atan2(
        lookY - rightEyeCenterY,
        lookX - rightEyeCenterX
      );
      const distR = isPanic
        ? maxRadius
        : Math.min(
            maxRadius,
            Math.hypot(lookX - rightEyeCenterX, lookY - rightEyeCenterY) / 36
          );
      const jitterR = isPanic ? (Math.random() - 0.5) * 2.2 : 0;

      const eyeDamp = 1 - Math.exp(-18 * dt);
      curEyeLX += (Math.cos(angleL) * distL + jitterL - curEyeLX) * eyeDamp;
      curEyeLY += (Math.sin(angleL) * distL + jitterL - curEyeLY) * eyeDamp;
      curEyeRX += (Math.cos(angleR) * distR + jitterR - curEyeRX) * eyeDamp;
      curEyeRY += (Math.sin(angleR) * distR + jitterR - curEyeRY) * eyeDamp;

      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute(
          "transform",
          `translate(${curEyeLX.toFixed(2)}, ${curEyeLY.toFixed(2)})`
        );
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute(
          "transform",
          `translate(${curEyeRX.toFixed(2)}, ${curEyeRY.toFixed(2)})`
        );
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      unsubScroll();
      cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const handlePoke = () => {
    setHop(true);
    const nextIdx = quipCounter % QUIPS.length;
    setQuipCounter((c) => c + 1);
    setBubbleText(panicking ? "NO TIME!! WYVERN!!" : QUIPS[nextIdx]);
    window.setTimeout(() => setHop(false), 320);
  };

  const handleDoublePoke = () => {
    setBubbleText("OH NO... YOU SUMMONED IT!");
    summonDragonShadow();
  };

  useEffect(() => {
    if (!bubbleText || panicking) return;
    const t = window.setTimeout(() => setBubbleText(null), 2500);
    return () => window.clearTimeout(t);
  }, [bubbleText, panicking]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed top-0 left-0 z-40"
      style={{ willChange: "transform" }}
    >
      {bubbleText && (
        <div
          role="status"
          aria-live="polite"
          className={`absolute w-max max-w-[230px] border px-3 py-1 font-mono text-[13px] font-semibold tracking-[0.04em] ${
            bubblePlacement === "below"
              ? "top-[calc(100%+8px)]"
              : "bottom-[calc(100%+8px)]"
          } ${
            bubbleAlign === "right" ? "right-0 text-right" : "left-0 text-left"
          } ${
            panicking
              ? "border-ink bg-accent text-accent-ink"
              : "border-accent bg-deep/95 text-ink"
          }`}
        >
          {bubbleText}
        </div>
      )}

      <button
        type="button"
        onClick={handlePoke}
        onDoubleClick={handleDoublePoke}
        aria-label="Yewu roaming twilight companion. Click to chat or double-click to summon the Wyvern."
        className={`companion-float pointer-events-auto relative cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-accent ${
          hop
            ? "-translate-y-5 transition-transform duration-150"
            : "transition-transform duration-200"
        }`}
      >
        <svg
          ref={bodyRef}
          width="108"
          height="114"
          viewBox="0 0 84 90"
          fill="none"
          className="h-[78px] w-[74px] sm:h-[96px] sm:w-[90px] lg:h-[114px] lg:w-[108px]"
          style={{
            transformOrigin: "center bottom",
          }}
        >
          {panicking && (
            <g>
              <rect x="36" y="1" width="3.5" height="9" fill="#ECB365" />
              <rect x="36" y="12" width="3.5" height="3" fill="#F3EFE6" />
              <rect x="44" y="1" width="3.5" height="9" fill="#ECB365" />
              <rect x="44" y="12" width="3.5" height="3" fill="#F3EFE6" />
            </g>
          )}

          {/* Floating geometric tail */}
          <path
            ref={tailRef}
            d="M18 66 L5 76 L13 82 L26 72 Z"
            fill="#0B5D7E"
            stroke="#ECB365"
            strokeWidth="1.5"
            style={{ transformOrigin: "22px 68px" }}
          />

          {/* Twin expressive ears */}
          <g
            style={{
              transformOrigin: "24px 32px",
              transform: panicking
                ? "rotate(-26deg)"
                : excited
                  ? "rotate(6deg)"
                  : "rotate(0deg)",
              transition: "transform 160ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <polygon
              points="18,34 12,12 34,25"
              fill="#064663"
              stroke="#ECB365"
              strokeWidth="1.6"
            />
            <polygon points="19,30 16,17 28,25" fill="#ECB365" />
          </g>

          <g
            style={{
              transformOrigin: "60px 32px",
              transform: panicking
                ? "rotate(26deg)"
                : excited
                  ? "rotate(-6deg)"
                  : "rotate(0deg)",
              transition: "transform 160ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <polygon
              points="66,34 72,12 50,25"
              fill="#064663"
              stroke="#ECB365"
              strokeWidth="1.6"
            />
            <polygon points="65,30 68,17 56,25" fill="#ECB365" />
          </g>

          {/* Main faceted cloak body */}
          <polygon
            points="16,30 68,30 75,56 66,80 54,73 42,84 30,73 18,80 9,56"
            fill="#04293A"
            stroke={panicking ? "#ECB365" : "#F3EFE6"}
            strokeWidth="2"
          />

          <polygon points="16,30 42,25 68,30 65,43 19,43" fill="#064663" />
          <polygon points="42,27 46,32 42,37 38,32" fill="#ECB365" />

          {panicking && (
            <polygon
              points="61,32 65,39 61,43 57,39"
              fill="#F3EFE6"
              stroke="#ECB365"
              strokeWidth="1"
            />
          )}

          {/* Expressive Eyes */}
          <g className={panicking ? "" : "companion-blink"}>
            <rect
              x="21"
              y={panicking ? "40" : "42"}
              width="18"
              height={panicking ? "19" : excited ? "17" : "15"}
              fill="#F3EFE6"
              stroke="#041C32"
              strokeWidth="1.8"
            />
            <g ref={leftPupilRef}>
              {panicking ? (
                <>
                  <rect x="27.5" y="47" width="5" height="5" fill="#041C32" />
                  <rect x="28.5" y="48" width="3" height="3" fill="#ECB365" />
                </>
              ) : (
                <>
                  <rect x="26" y="46" width="8.5" height="8.5" fill="#041C32" />
                  <rect x="27.8" y="47.8" width="5" height="5" fill="#ECB365" />
                  <rect x="27" y="46.8" width="2.2" height="2.2" fill="#F3EFE6" />
                </>
              )}
            </g>

            <rect
              x="45"
              y={panicking ? "40" : "42"}
              width="18"
              height={panicking ? "19" : excited ? "17" : "15"}
              fill="#F3EFE6"
              stroke="#041C32"
              strokeWidth="1.8"
            />
            <g ref={rightPupilRef}>
              {panicking ? (
                <>
                  <rect x="51.5" y="47" width="5" height="5" fill="#041C32" />
                  <rect x="52.5" y="48" width="3" height="3" fill="#ECB365" />
                </>
              ) : (
                <>
                  <rect x="50" y="46" width="8.5" height="8.5" fill="#041C32" />
                  <rect x="51.8" y="47.8" width="5" height="5" fill="#ECB365" />
                  <rect x="51" y="46.8" width="2.2" height="2.2" fill="#F3EFE6" />
                </>
              )}
            </g>
          </g>

          {panicking ? (
            <path
              d="M32 67 L36 62 L40 67 L44 62 L48 67 L52 62 L52 70 L32 70 Z"
              fill="#041C32"
              stroke="#ECB365"
              strokeWidth="1.6"
            />
          ) : excited ? (
            <path
              d="M35 64 Q42 70 49 64"
              fill="none"
              stroke="#ECB365"
              strokeWidth="2.4"
              strokeLinecap="square"
            />
          ) : (
            <>
              <rect x="37" y="64" width="10" height="3" fill="#0B5D7E" />
              <rect x="21" y="62" width="6" height="2.5" fill="#ECB365" fillOpacity="0.72" />
              <rect x="57" y="62" width="6" height="2.5" fill="#ECB365" fillOpacity="0.72" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
