"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Flame, Menu, X } from "lucide-react";
import { KalisMonogram } from "@/components/interactive/KalisMonogram";
import {
  subscribeScroll,
  useAppUI,
} from "@/components/layout/ThemeProvider";
import { summonDragonShadow } from "@/components/interactive/DragonShadowPass";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "WORK", href: "/#work" },
  { label: "ABOUT", href: "/#about" },
  { label: "STACK", href: "/#stack" },
  { label: "CONTACT", href: "/#contact" },
];

export function Navbar() {
  const { setCmdOpen } = useAppUI();
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return subscribeScroll((detail) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, detail.progress)).toFixed(4)})`;
      }
    });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-30 h-16 border-b border-hairline bg-deep/95">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 md:px-10 lg:px-14">
          <Link
            href="/"
            className="flex items-center gap-3 text-ink"
            aria-label="YEWUUE — Home"
          >
            <KalisMonogram size={30} />
            <span className="font-display text-[16px] font-bold tracking-[0.04em]">
              {profile.brand}
            </span>
          </Link>   

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="roll-link h-[19px] font-mono text-[13px] font-medium tracking-[0.06em] text-ink"
              >
                <span className="roll-link-track">
                  <span className="block h-[19px] leading-[19px]">
                    {link.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="block h-[19px] leading-[19px] text-accent"
                  >
                    {link.label}
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={summonDragonShadow}
              aria-label="Summon Wyvern shadow boss sweep"
              title="Summon Wyvern"
              className="flex h-10 w-10 cursor-pointer items-center justify-center bg-violet text-accent transition-colors duration-150 hover:bg-accent hover:text-accent-ink"
            >
              <Flame className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette (Ctrl+K or Command+K)"
              className="flex h-10 cursor-pointer items-center gap-2 bg-violet px-3 font-mono text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-plum"
            >
              <span className="hidden sm:inline">MENU</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center bg-violet text-ink transition-colors duration-150 hover:bg-plum md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Live 2px crimson scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-16 bottom-0 z-20 flex flex-col justify-between bg-deep px-5 py-8 md:hidden"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col divide-y divide-hairline border-y border-hairline">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[60px] items-center justify-between font-display text-2xl font-bold text-ink"
              >
                <span>{link.label}</span>
                <span className="font-mono text-[13px] text-accent">→</span>
              </Link>
            ))}
          </nav>

          <div className="space-y-3 border-t border-hairline pt-6">
            <a
              href={`mailto:${profile.email}`}
              className="btn-sharp btn-sharp-primary w-full"
            >
              Email {profile.brand}
            </a>
            <p className="font-mono text-[13px] text-muted">
              {profile.fullName} · {profile.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
