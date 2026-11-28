"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAppUI } from "./ThemeProvider";

export function BlueprintOverlay() {
  const { blueprint, toggleBlueprint } = useAppUI();
  const [viewport, setViewport] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!blueprint) return;
    const update = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [blueprint]);

  if (!blueprint) return null;

  const breakpoint =
    viewport.w >= 1280
      ? "XL"
      : viewport.w >= 1024
        ? "LG"
        : viewport.w >= 768
          ? "MD"
          : "SM";

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        <div className="mx-auto grid h-full max-w-[1320px] grid-cols-4 gap-4 px-5 md:grid-cols-12 md:gap-6 md:px-10 lg:px-14">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-full border-x ${idx >= 4 ? "hidden md:block" : ""}`}
              style={{
                borderColor: "var(--blueprint-line)",
                backgroundColor: "var(--blueprint-fill)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-5 z-50 flex items-center gap-3 border border-accent bg-deep px-3 py-2 font-mono text-[13px] text-ink tabular"
      >
        <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
        <span>
          YEWUUE BLUEPRINT · {viewport.w}×{viewport.h} ({breakpoint}) · 0PX
        </span>
        <button
          type="button"
          onClick={toggleBlueprint}
          aria-label="Disable Blueprint grid mode"
          className="flex h-6 w-6 cursor-pointer items-center justify-center bg-violet text-ink transition-colors duration-150 hover:bg-accent hover:text-accent-ink"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </>
  );
}
