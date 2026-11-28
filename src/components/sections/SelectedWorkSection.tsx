"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectMediaViewport } from "@/components/interactive/ProjectPreviewStage";
import { TwilightCentipede } from "@/components/interactive/TwilightCentipede";

gsap.registerPlugin(ScrollTrigger);

export function SelectedWorkSection() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 140);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top 64px",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            if (counterRef.current) {
              const current = Math.min(
                projects.length,
                Math.floor(self.progress * projects.length) + 1
              );
              counterRef.current.textContent = `${String(current).padStart(2, "0")} / 0${projects.length}`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={outerRef}
      aria-labelledby="work-heading"
      className="relative border-b border-hairline bg-gradient-to-b from-[#041C32] via-[#04293A] to-[#064663] lg:h-[290vh]"
    >
      <div className="relative overflow-hidden py-12 lg:sticky lg:top-16 lg:flex lg:h-[calc(100svh-64px)] lg:flex-col lg:justify-center lg:py-8">
        <div
          aria-hidden="true"
          className="twilight-grid-bg pointer-events-none absolute inset-0 opacity-65"
        />

        {/* Giant stealth twilight centipede hiding UNDER & peeking/slithering through gaps between project cards */}
        <TwilightCentipede variant="work" className="z-[12]" />

        {/* Compact symmetric stage header + live horizontal boss progress rail */}
        <div className="relative z-20 mx-auto mb-6 flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-4 px-5 md:px-10 lg:px-14">
          <div>
            <p className="font-mono text-[13px] tracking-[0.14em] text-accent">
              STAGE 02 // SHIPPED BUILDS 01—05
            </p>
            <h2
              id="work-heading"
              className="mt-1 font-display text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink"
            >
              SELECTED WORK
            </h2>
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <span
              ref={counterRef}
              className="font-mono text-[13px] font-medium text-ink tabular"
            >
              01 / 05
            </span>
            <div className="h-[3px] w-40 bg-navy">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-accent"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="font-mono text-[13px] text-muted">SCROLL →</span>
          </div>
        </div>

        {/* Horizontal track on desktop (cards at z-15 so centipede at z-12 hides under cards & emerges through the gaps!) */}
        <div
          ref={trackRef}
          className="relative z-[15] flex flex-col gap-8 px-5 md:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-10 lg:pl-[max(3.5rem,calc((100vw-1320px)/2+3.5rem))] lg:pr-28 will-change-transform"
        >
          {projects.map((project) => (
            <article
              key={project.slug}
              data-companion-note={`${project.index}: ${project.name.toUpperCase()}!`}
              className="corner-frame group relative flex w-full flex-col justify-between border border-hairline bg-deep transition-colors duration-200 hover:border-accent lg:w-[min(70vw,740px)] lg:shrink-0"
            >
              <div
                className="flex items-center justify-between border-b border-hairline px-5 py-2.5 font-mono text-[13px]"
                style={{ backgroundColor: project.accentBand }}
              >
                <span className="font-semibold text-ink tabular">
                  {project.index} · {project.category}
                </span>
                <span className="text-ink/85 tabular">
                  {project.featured ? "FEATURED" : "ARCHIVE"} · {project.year}
                </span>
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="block flex-1 overflow-hidden focus-visible:outline-none"
                aria-label={`Open ${project.name} case study`}
              >
                <ProjectMediaViewport project={project} />
              </Link>

              <div className="border-t border-hairline bg-deep p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.15] font-bold tracking-[-0.02em] text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors duration-150 group-hover:text-accent"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <span className="font-mono text-[13px] text-muted">
                    {project.role}
                  </span>
                </div>

                <p className="mt-2 text-[16px] leading-[1.45] text-muted">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-navy px-2.5 py-0.5 font-mono text-[13px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/work/${project.slug}`}
                    className="link-draw shrink-0 font-mono text-[13px] font-medium text-accent"
                  >
                    <span>INSPECT</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
