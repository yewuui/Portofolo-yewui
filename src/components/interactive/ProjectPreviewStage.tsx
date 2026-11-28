"use client";

import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

export function BotArchitectureSchematic() {
  return (
    <div className="flex h-full min-h-[260px] w-full items-center justify-center bg-deep p-5">
      <svg
        viewBox="0 0 420 240"
        className="h-auto w-full max-w-[400px]"
        role="img"
        aria-label="Architecture schematic of Go Telegram Bot connected to local laptop controls and platoon attendance database"
      >
        <rect
          x="14"
          y="82"
          width="112"
          height="74"
          fill="#04293A"
          stroke="#A8C2CE"
          strokeWidth="1.25"
        />
        <text x="26" y="106" fill="#ECB365" fontSize="10" fontFamily="var(--font-mono)">
          INGRESS
        </text>
        <text x="26" y="128" fill="#F3EFE6" fontSize="13" fontWeight="700" fontFamily="var(--font-display)">
          Telegram
        </text>
        <text x="26" y="144" fill="#A8C2CE" fontSize="10" fontFamily="var(--font-mono)">
          /cmd · /absen
        </text>

        <path d="M126 119 H160" stroke="#ECB365" strokeWidth="1.75" />
        <polygon points="160,115 168,119 160,123" fill="#ECB365" />

        <rect
          x="168"
          y="74"
          width="98"
          height="90"
          fill="#064663"
          stroke="#ECB365"
          strokeWidth="1.5"
        />
        <text x="180" y="98" fill="#ECB365" fontSize="10" fontFamily="var(--font-mono)">
          WORKER
        </text>
        <text x="180" y="122" fill="#F3EFE6" fontSize="14" fontWeight="700" fontFamily="var(--font-display)">
          Go Bot
        </text>
        <text x="180" y="140" fill="#A8C2CE" fontSize="10" fontFamily="var(--font-mono)">
          Auth & Parse
        </text>

        <path d="M266 102 H286 V56 H302" fill="none" stroke="#F3EFE6" strokeWidth="1.25" />
        <path d="M266 136 H286 V184 H302" fill="none" stroke="#ECB365" strokeWidth="1.25" />

        <rect
          x="302"
          y="20"
          width="104"
          height="70"
          fill="#04293A"
          stroke="#A8C2CE"
          strokeWidth="1.25"
        />
        <text x="312" y="42" fill="#A8C2CE" fontSize="10" fontFamily="var(--font-mono)">
          LOCAL HOST
        </text>
        <text x="312" y="64" fill="#F3EFE6" fontSize="13" fontWeight="700" fontFamily="var(--font-display)">
          Laptop OS
        </text>
        <text x="312" y="79" fill="#A8C2CE" fontSize="10" fontFamily="var(--font-mono)">
          Remote exec
        </text>

        <rect
          x="302"
          y="148"
          width="104"
          height="72"
          fill="#0B5D7E"
          stroke="#ECB365"
          strokeWidth="1.5"
        />
        <text x="312" y="170" fill="#ECB365" fontSize="10" fontFamily="var(--font-mono)">
          DATABASE
        </text>
        <text x="312" y="192" fill="#F3EFE6" fontSize="13" fontWeight="700" fontFamily="var(--font-display)">
          Platoon DB
        </text>
        <text x="312" y="208" fill="#F3EFE6" fontSize="10" fontFamily="var(--font-mono)">
          Auto recap
        </text>
      </svg>
    </div>
  );
}

export function ProjectMediaViewport({
  project,
  priority = false,
}: {
  project: ProjectItem;
  priority?: boolean;
}) {
  const { media } = project;

  if (media.kind === "schematic" || !media.src) {
    return <BotArchitectureSchematic />;
  }

  if (media.kind === "mobile") {
    return (
      <div className="twilight-grid-bg flex h-full min-h-[280px] w-full items-center justify-center bg-deep/90 px-5 py-6">
        <div className="relative w-[156px] border border-accent/80 bg-[#02101D] p-1 sm:w-[172px]">
          <div className="relative aspect-[9/20] w-full overflow-hidden bg-[#02101D]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="(max-width: 768px) 180px, 210px"
              priority={priority}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    );
  }

  if (media.kind === "game") {
    return (
      <div className="twilight-grid-bg flex h-full min-h-[280px] w-full items-center justify-center bg-deep/90 p-5">
        <div className="relative aspect-[1053/818] w-full max-w-[400px] overflow-hidden border border-accent/70 bg-deep">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(max-width: 1024px) 92vw, 440px"
            priority={priority}
            className="pixel-art object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="twilight-grid-bg flex h-full min-h-[280px] w-full items-center justify-center bg-deep/90 p-4 sm:p-5">
      <div className="w-full border border-hairline bg-deep">
        <div className="flex items-center justify-between border-b border-hairline bg-navy/70 px-3 py-1.5 font-mono text-[13px] text-muted">
          <span>{project.slug}.yewu.biz.id</span>
          <span className="text-accent">{project.year}</span>
        </div>
        <div className="relative aspect-[1916/945] w-full overflow-hidden bg-deep">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(max-width: 1024px) 95vw, 680px"
            priority={priority}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>
    </div>
  );
}
