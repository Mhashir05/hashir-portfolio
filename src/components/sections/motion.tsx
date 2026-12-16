"use client";

import { domAnimation, LazyMotion, m, useInView, useReducedMotion } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

const INSTANT = { duration: 0 } as const;

const VIEWPORT = { once: true, amount: "some", margin: "0px 0px -12% 0px" } as const;

const WRITTEN = {
  hidden: { opacity: 0, transform: "translateY(0.45em)", clipPath: "inset(0% 0% 99% 0%)" },
  shown: { opacity: 1, transform: "translateY(0em)", clipPath: "inset(-20% -5% -35% -5%)" },
};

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

type RiseWordsProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function RiseWords({ text, className, delay = 0 }: RiseWordsProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT);
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="ea-rise-mask">
            <m.span
              className="inline-block"
              initial={{ transform: "translateY(105%)" }}
              animate={inView || reduceMotion ? { transform: "translateY(0%)" } : undefined}
              transition={reduceMotion ? INSTANT : { delay: delay + index * 0.06, duration: 1.05, ease: EASE }}
            >
              {word}
            </m.span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}

type WrittenProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li";
};

export function Written({ children, className, delay = 0, as = "div" }: WrittenProps) {
  const reduceMotion = useReducedMotion();
  const Component = as === "p" ? m.p : as === "li" ? m.li : m.div;

  return (
    <Component
      className={className}
      initial={WRITTEN.hidden}
      whileInView={WRITTEN.shown}
      viewport={VIEWPORT}
      transition={reduceMotion ? INSTANT : { delay, duration: 0.9, ease: EASE }}
    >
      {children}
    </Component>
  );
}

export function DrawnRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <m.hr
      aria-hidden
      className={className}
      initial={{ transform: "scaleX(0)" }}
      whileInView={{ transform: "scaleX(1)" }}
      viewport={VIEWPORT}
      transition={reduceMotion ? INSTANT : { delay, duration: 1, ease: EASE }}
    />
  );
}
