"use client";

import { domAnimation, LazyMotion } from "motion/react";
import { useSyncExternalStore, type ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);

      list.addEventListener("change", onChange);

      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
