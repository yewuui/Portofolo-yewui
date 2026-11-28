"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Flame,
  Grid,
  Search,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { useAppUI } from "@/components/layout/ThemeProvider";
import { summonDragonShadow } from "@/components/interactive/DragonShadowPass";

interface CommandItem {
  id: string;
  group: "Navigate" | "Projects" | "Actions" | "Social";
  label: string;
  hint?: string;
  keywords: string;
  run: () => void;
}

function CommandPaletteDialog() {
  const router = useRouter();
  const { setCmdOpen, blueprint, toggleBlueprint } = useAppUI();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const navigate = (href: string) => {
      setCmdOpen(false);
      router.push(href);
    };

    return [
      {
        id: "nav-home",
        group: "Navigate",
        label: "Home",
        hint: "/",
        keywords: "home top start hero yewuue",
        run: () => navigate("/"),
      },
      {
        id: "nav-work",
        group: "Navigate",
        label: "Selected Work",
        hint: "#work",
        keywords: "work projects showcase horizontal",
        run: () => navigate("/#work"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "Capabilities & Milestones",
        hint: "#about",
        keywords: "about bio milestones smkn bantul",
        run: () => navigate("/#about"),
      },
      {
        id: "nav-stack",
        group: "Navigate",
        label: "Interactive Tech Stack",
        hint: "#stack",
        keywords: "stack skills laravel nextjs flutter go godot",
        run: () => navigate("/#stack"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Direct Contact",
        hint: "#contact",
        keywords: "contact email hire freelance",
        run: () => navigate("/#contact"),
      },
      ...projects.map<CommandItem>((p) => ({
        id: `work-${p.slug}`,
        group: "Projects",
        label: `${p.index} — ${p.name}`,
        hint: p.category,
        keywords: `${p.name} ${p.stack.join(" ")} ${p.category} ${p.tagline}`,
        run: () => navigate(`/work/${p.slug}`),
      })),
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied
          ? "Email copied to clipboard"
          : `Copy email (${profile.email})`,
        hint: "Clipboard",
        keywords: "copy email mail contact kalislintang",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              setCmdOpen(false);
            }, 600);
          } catch {
            window.location.href = `mailto:${profile.email}`;
            setCmdOpen(false);
          }
        },
      },
      {
        id: "act-cv",
        group: "Actions",
        label: "Open CV / Resume (PDF)",
        hint: "PDF",
        keywords: "cv resume pdf download profile",
        run: () => {
          window.open(profile.cvPath, "_blank", "noopener,noreferrer");
          setCmdOpen(false);
        },
      },
      {
        id: "act-dragon",
        group: "Actions",
        label: "Summon Wyvern Shadow (Boss Sweep)",
        hint: "Boss Event",
        keywords: "dragon wyvern boss shadow panic monster summon",
        run: () => {
          setCmdOpen(false);
          summonDragonShadow();
        },
      },
      {
        id: "act-blueprint",
        group: "Actions",
        label: blueprint
          ? "Disable Blueprint Grid Mode"
          : "Enable Blueprint Grid Mode",
        hint: "Easter Egg",
        keywords: "blueprint grid wireframe layout inspect columns",
        run: () => {
          toggleBlueprint();
          setCmdOpen(false);
        },
      },
      ...profile.socials.map<CommandItem>((s) => ({
        id: `soc-${s.label.toLowerCase()}`,
        group: "Social",
        label: `${s.label} (${s.handle})`,
        hint: "External",
        keywords: `${s.label} ${s.handle} social profile`,
        run: () => {
          window.open(s.href, "_blank", "noopener,noreferrer");
          setCmdOpen(false);
        },
      })),
    ];
  }, [router, setCmdOpen, blueprint, toggleBlueprint, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length
    ? Math.min(activeIndex, filtered.length - 1)
    : 0;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeIndex]) {
      event.preventDefault();
      filtered[safeIndex].run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="YEWUUE command palette"
      onKeyDown={handleKeyDown}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.14 }}
        className="fixed inset-0"
        style={{ backgroundColor: "var(--scrim)" }}
        onClick={() => setCmdOpen(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.99 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="corner-frame relative z-10 w-full max-w-[600px] border border-plum bg-deep"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-accent"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to project, copy email, toggle blueprint..."
            aria-label="Search commands"
            className="w-full bg-transparent text-[16px] text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCmdOpen(false)}
            aria-label="Close command palette"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center bg-violet text-ink transition-colors duration-150 hover:bg-accent hover:text-accent-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div
          className="max-h-[380px] overflow-y-auto py-2"
          role="listbox"
          data-lenis-prevent
        >
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-[13px] text-muted">
              No matches for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === safeIndex;
              const showGroup =
                idx === 0 || filtered[idx - 1].group !== item.group;

              return (
                <div key={item.id}>
                  {showGroup && (
                    <div className="px-4 pt-3 pb-1 font-mono text-[13px] text-accent">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-[16px] transition-colors duration-100 ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "bg-transparent text-ink hover:bg-navy/70"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.id === "act-copy-email" ? (
                        copied ? (
                          <Check className="h-4 w-4" strokeWidth={1.5} />
                        ) : (
                          <Copy className="h-4 w-4" strokeWidth={1.5} />
                        )
                      ) : item.id === "act-cv" ? (
                        <FileText className="h-4 w-4" strokeWidth={1.5} />
                      ) : item.id === "act-dragon" ? (
                        <Flame className="h-4 w-4" strokeWidth={1.5} />
                      ) : item.id === "act-blueprint" ? (
                        <Grid className="h-4 w-4" strokeWidth={1.5} />
                      ) : item.group === "Social" ? (
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      ) : null}
                      <span>{item.label}</span>
                    </span>
                    {item.hint && (
                      <span
                        className={`font-mono text-[13px] ${
                          isActive ? "text-accent-ink" : "text-muted"
                        }`}
                      >
                        {item.hint}
                      </span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-hairline bg-navy/40 px-4 py-2 font-mono text-[13px] text-muted">
          <span>↑↓ NAVIGATE · ↵ OPEN</span>
          <span>ESC CLOSE</span>
        </div>
      </motion.div>
    </div>
  );
}

export function CommandPalette() {
  const { cmdOpen } = useAppUI();

  return <AnimatePresence>{cmdOpen && <CommandPaletteDialog />}</AnimatePresence>;
}
