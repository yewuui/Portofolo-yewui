"use client";

import Link from "next/link";
import { KalisMonogram } from "@/components/interactive/KalisMonogram";
import { FooterChaseStage } from "@/components/interactive/FooterChaseStage";
import { useAppUI } from "@/components/layout/ThemeProvider";
import { profile } from "@/data/profile";

export function Footer() {
  const { setCmdOpen, blueprint, toggleBlueprint } = useAppUI();

  return (
    <footer className="relative z-20 border-t border-hairline bg-deep">
      <FooterChaseStage />
      <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 py-7 md:flex-row md:items-center md:justify-between md:px-10 lg:px-14">
        <div className="flex items-center gap-3">
          <KalisMonogram size={24} />
          <p className="font-mono text-[13px] text-muted tabular">
            © 2026 {profile.brand} ({profile.fullName}) · {profile.domain}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[13px]">
          <Link href="/#work" className="link-draw text-ink">
            WORK
          </Link>
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw text-ink"
          >
            CV.PDF
          </a>
          <button
            type="button"
            onClick={toggleBlueprint}
            className="link-draw cursor-pointer text-muted hover:text-ink"
          >
            GRID:{blueprint ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="link-draw cursor-pointer text-accent"
          >
            ⌘K
          </button>
        </div>
      </div>
    </footer>
  );
}
