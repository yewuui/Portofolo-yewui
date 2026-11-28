"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordLeftRef = useRef<HTMLSpanElement>(null);
  const wordRightRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      if (!clockRef.current) return;
      try {
        clockRef.current.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        clockRef.current.textContent = "--:--:--";
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profile.hero.roles.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-in]", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (wordLeftRef.current && wordRightRef.current) {
        gsap.to(wordLeftRef.current, {
          xPercent: -11,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(wordRightRef.current, {
          xPercent: 11,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="twilight-stage relative flex min-h-[calc(100svh-64px)] flex-col justify-between overflow-hidden"
    >
      {/* Top abyssal-teal to gold arena energy bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#04293A] via-[#064663] to-[#ECB365]"
      />

      {/* Boss-arena subtle horizon radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 48%, rgba(236, 179, 101, 0.14) 0%, rgba(6, 70, 99, 0.34) 40%, transparent 74%)",
        }}
      />

      {/* Subtle architectural crosshair axis behind the monument */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1320px] px-5 md:px-10 lg:px-14"
      >
        <div className="relative h-full w-full">
          <span className="absolute top-0 bottom-0 left-1/2 w-px bg-hairline/40" />
          <span className="absolute top-1/2 right-0 left-0 h-px bg-hairline/35" />
        </div>
      </div>

      {/* Main symmetric architectural stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-5 pt-5 pb-10 md:px-10 md:pt-7 lg:px-14 lg:pb-12">
        {/* Compact Boss Arena telemetry rail */}
        <div
          data-hero-in
          className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3 font-mono text-[13px] text-muted tabular"
        >
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-ink">
              {profile.availability}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span>{profile.location}</span>
            <span className="text-ink">
              <span ref={clockRef}>--:--:--</span> {profile.timezoneLabel}
            </span>
          </div>
        </div>

        {/* Monumental Scroll-Splitting Typographic Centerpiece */}
        <div className="flex flex-1 flex-col justify-center py-8 lg:py-10">
          <div
            data-hero-in
            className="flex flex-wrap items-center justify-between gap-3 font-mono text-[13px] tracking-[0.14em]"
          >
            <span className="text-accent">
             {profile.fullName.toUpperCase()}
            </span>
            <span className="hidden h-px flex-1 bg-hairline sm:block" aria-hidden="true" />
            <span className="text-muted">IT SOFTWARE ENGINEER</span>
          </div>

          <h1
            id="hero-heading"
            data-hero-in
            className="mt-4 flex flex-wrap items-baseline justify-center font-display text-[clamp(3.6rem,12.2vw,10.2rem)] leading-[0.88] font-black tracking-[-0.045em] select-none sm:mt-5"
          >
            <span
              ref={wordLeftRef}
              className="inline-block text-ink will-change-transform"
            >
              YEW
            </span>
            <span
              ref={wordRightRef}
              className="inline-block text-accent will-change-transform"
            >
              UUE
            </span>
          </h1>
        </div>

        {/* Bottom Command Deck: Mission & Role Swapper + Actions */}
        <div
          data-hero-in
          className="grid grid-cols-1 items-end gap-6 border-t border-hairline pt-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: Kinetic Role + Hook + Badges */}
          <div className="lg:col-span-6">
            <div className="relative h-[38px] overflow-hidden sm:h-[44px]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.p
                  key={profile.hero.roles[roleIdx]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-accent"
                >
                  {profile.hero.roles[roleIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-2.5 max-w-[44ch] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
              {profile.hero.hook}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[13px] text-ink">
              <span className="bg-navy px-2.5 py-1 text-muted">
                SMKN 1 BANTUL · RPL
              </span>
            </div>
          </div>

          {/* Right: Primary Actions + CV & Scroll Hint */}
          <div className="flex flex-col pr-24 sm:pr-0 lg:col-span-6 lg:items-end lg:text-right">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href="#work"
                data-companion-note="LET'S CHECK THE BUILDS ↓"
                className="btn-sharp btn-sharp-primary group"
              >
                <span>Selected Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a
                href={`mailto:${profile.email}`}
                data-companion-note="DIRECT LINE TO KALIS!"
                className="btn-sharp btn-sharp-secondary"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <div className="mt-4 flex items-center gap-5 font-mono text-[13px] text-muted">
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-ink"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
              <span>SCROLL ↓</span>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
}
