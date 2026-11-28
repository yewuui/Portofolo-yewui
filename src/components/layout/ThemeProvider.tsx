"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface ScrollMetrics {
  progress: number;
  velocity: number;
  scrollY: number;
}

type ScrollListener = (metrics: ScrollMetrics) => void;

const scrollListeners = new Set<ScrollListener>();
let latestMetrics: ScrollMetrics = { progress: 0, velocity: 0, scrollY: 0 };

export function subscribeScroll(listener: ScrollListener): () => void {
  scrollListeners.add(listener);
  listener(latestMetrics);
  return () => {
    scrollListeners.delete(listener);
  };
}

function notifyScroll(progress: number, velocity: number, scrollY: number) {
  latestMetrics = { progress, velocity, scrollY };
  scrollListeners.forEach((fn) => fn(latestMetrics));
}

interface AppUIContextValue {
  blueprint: boolean;
  toggleBlueprint: () => void;
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;
  scrollToTarget: (target: string | number) => void;
}

const AppUIContext = createContext<AppUIContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [blueprint, setBlueprint] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const onNativeScroll = () => {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        notifyScroll(progress, 0, window.scrollY);
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
      return () => window.removeEventListener("scroll", onNativeScroll);
    }

    // Crisp, immediate-response cubic-out easing (0.72s): buttery smooth with zero slippery drift
    const lenis = new Lenis({
      duration: 0.72,
      easing: (t) => 1 - Math.pow(1 - t, 3.2),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      notifyScroll(
        Number.isFinite(e.progress) ? e.progress : 0,
        Number.isFinite(e.velocity) ? e.velocity : 0,
        Number.isFinite(e.scroll) ? e.scroll : 0
      );
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    notifyScroll(0, 0, 0);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (cmdOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [cmdOpen]);

  const scrollToTarget = useCallback((target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const node = document.querySelector(target);
      node?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprint((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute("data-blueprint", "on");
      } else {
        document.documentElement.removeAttribute("data-blueprint");
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AppUIContext.Provider
      value={{
        blueprint,
        toggleBlueprint,
        cmdOpen,
        setCmdOpen,
        scrollToTarget,
      }}
    >
      {children}
    </AppUIContext.Provider>
  );
}

export function useAppUI() {
  const ctx = useContext(AppUIContext);
  if (!ctx) {
    throw new Error("useAppUI must be used inside ThemeProvider");
  }
  return ctx;
}
