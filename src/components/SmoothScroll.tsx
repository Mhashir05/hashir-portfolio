"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";

const MAX_CORRECTIONS = 3;

function AnchorScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;

      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href");

      if (!hash || hash === "#") return;

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));

      if (!target) return;

      event.preventDefault();

      const immediate = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const scrollToTarget = (attempt: number) => {
        lenis.scrollTo(target, {
          immediate,
          duration: attempt === 0 ? undefined : 0.5,
          onComplete: () => {
            requestAnimationFrame(() =>
              requestAnimationFrame(() => {
                if (attempt < MAX_CORRECTIONS && Math.abs(target.getBoundingClientRect().top) > 2) {
                  scrollToTarget(attempt + 1);
                }
              }),
            );
          },
        });
      };

      scrollToTarget(0);
    };

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        duration: 1.3,
        smoothWheel: true,
        virtualScroll: () => document.documentElement.style.overflow !== "hidden",
      }}
    >
      <AnchorScroll />
      {children}
    </ReactLenis>
  );
}
