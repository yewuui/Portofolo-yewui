"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { capabilityPanels, milestones } from "@/data/experience";
import { MagneticStackBoard } from "@/components/interactive/MagneticStackBoard";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_WORDS = new Set([
  "backend",
  "full-stack",
  "mobile",
  "offline",
  "LAN",
  "real",
  "problems",
]);

export function AboutSection() {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string>(capabilityPanels[0].id);

  const words = profile.manifesto.split(" ");

  useEffect(() => {
    const el = manifestoRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-scrub-word]",
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 42%",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-hairline bg-gradient-to-b from-[#064663] via-[#04293A] to-[#041C32] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14">
        {/* Scroll-scrubbed word illumination manifesto */}
        <div
          ref={manifestoRef}
          className="border-b border-hairline pb-12 md:pb-16"
        >
          <p className="font-mono text-[13px] tracking-[0.14em] text-accent">
            {profile.fullName.toUpperCase()}
          </p>
          <h2
            id="about-heading"
            className="mt-4 max-w-[26ch] font-display text-[clamp(1.75rem,4vw,3.4rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink"
          >
            {words.map((word, idx) => {
              const clean = word.replace(/[^a-zA-Z0-9-]/g, "");
              const isAccent = HIGHLIGHT_WORDS.has(clean);
              return (
                <span
                  key={`${word}-${idx}`}
                  data-scrub-word
                  className={`mr-[0.28em] inline-block ${
                    isAccent ? "text-accent" : "text-ink"
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h2>
        </div>

        {/* Interactive Rishafy-inspired Expandable Capabilities + Compact Milestones */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-[13px] tracking-[0.12em] text-muted">
              WHAT I DO
            </p>

            {capabilityPanels.map((panel) => {
              const isOpen = openId === panel.id;
              return (
                <div
                  key={panel.id}
                  onMouseEnter={() => setOpenId(panel.id)}
                  onClick={() => setOpenId(panel.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenId(panel.id);
                    }
                  }}
                  aria-expanded={isOpen}
                  className={`corner-frame cursor-pointer border border-dashed p-5 transition-colors duration-200 ${
                    isOpen
                      ? "border-accent bg-deep/90"
                      : "border-hairline bg-deep/55 hover:border-plum"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[13px] text-accent tabular">
                        {panel.index}
                      </span>
                      <h3 className="font-display text-[clamp(1.2rem,2vw,1.65rem)] font-bold tracking-[-0.02em] text-ink">
                        {panel.title}
                      </h3>
                    </div>
                    <ArrowDown
                      className={`h-5 w-5 text-accent transition-transform duration-200 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  {isOpen && (
                    <div className="mt-4 border-t border-hairline pt-4">
                      <p className="max-w-[54ch] text-[16px] leading-[1.55] text-muted">
                        {panel.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {panel.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-violet px-2.5 py-1 font-mono text-[13px] text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Compact High-Density Milestones */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[13px] tracking-[0.12em] text-muted">
                TRACK RECORD
              </p>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw font-mono text-[13px] text-accent"
              >
                <span>CV.PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-4 divide-y divide-hairline border border-hairline bg-deep/75">
              {milestones.map((m) => (
                <li
                  key={`${m.year}-${m.label}`}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors duration-150 hover:bg-navy/60"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-[16px] font-semibold text-ink">
                      {m.label}
                    </p>
                    <p className="font-mono text-[13px] text-muted">{m.org}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] text-accent tabular">
                    {m.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Magnetic Physics Stack Board */}
        <div id="stack" className="mt-12 scroll-mt-20">
          <MagneticStackBoard />
        </div>
      </div>
    </section>
  );
}
