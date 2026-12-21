"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SWEEP_DELAY = 150;
const SAFETY_DELAY = 1500;

const inRevealZone = (element: Element) => element.getBoundingClientRect().top < window.innerHeight;

const looksHidden = (element: HTMLElement) => {
  if (element.getAnimations({ subtree: true }).length > 0) return false;

  if (element.dataset.reveal === "rise") {
    const word = element.querySelector(".ea-rise-mask > span");

    return word ? new DOMMatrixReadOnly(getComputedStyle(word).transform).m42 !== 0 : false;
  }

  if (element.dataset.reveal === "rule") {
    return new DOMMatrixReadOnly(getComputedStyle(element).transform).m11 !== 1;
  }

  return getComputedStyle(element).opacity !== "1";
};

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const pending = new Set<HTMLElement>();
    let sweepTimer = 0;
    let safetyTimer = 0;

    const show = (element: HTMLElement, instant = false) => {
      if (instant) element.setAttribute("data-instant", "");

      element.setAttribute("data-shown", "");
      observer.unobserve(element);
      pending.delete(element);
    };

    const safetyCheck = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        if (!inRevealZone(element)) return;

        if (!element.hasAttribute("data-shown")) show(element, true);
        else if (looksHidden(element)) element.setAttribute("data-instant", "");
      });
    };

    const sweep = () => {
      pending.forEach((element) => {
        if (inRevealZone(element)) show(element);
      });

      window.clearTimeout(safetyTimer);
      safetyTimer = window.setTimeout(safetyCheck, SAFETY_DELAY);
    };

    const scheduleSweep = () => {
      window.clearTimeout(sweepTimer);
      sweepTimer = window.setTimeout(sweep, SWEEP_DELAY);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        }

        window.clearTimeout(safetyTimer);
        safetyTimer = window.setTimeout(safetyCheck, SAFETY_DELAY);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((element) => {
      pending.add(element);
      observer.observe(element);
    });

    root.classList.add("ea-reveal-ready", "ea-reveal-live");

    const handleClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest?.('a[href^="#"]')) scheduleSweep();
    };

    window.addEventListener("scroll", scheduleSweep, { passive: true });
    window.addEventListener("scrollend", sweep);
    window.addEventListener("resize", scheduleSweep);
    window.addEventListener("hashchange", scheduleSweep);
    window.addEventListener("popstate", scheduleSweep);
    window.addEventListener("pageshow", scheduleSweep);
    document.addEventListener("click", handleClick);

    scheduleSweep();

    return () => {
      observer.disconnect();
      window.clearTimeout(sweepTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", scheduleSweep);
      window.removeEventListener("scrollend", sweep);
      window.removeEventListener("resize", scheduleSweep);
      window.removeEventListener("hashchange", scheduleSweep);
      window.removeEventListener("popstate", scheduleSweep);
      window.removeEventListener("pageshow", scheduleSweep);
      document.removeEventListener("click", handleClick);
    };
  }, [pathname]);

  return null;
}
