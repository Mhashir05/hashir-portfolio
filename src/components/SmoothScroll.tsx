"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        duration: 1.3,
        smoothWheel: true,
        anchors: true,
        virtualScroll: () => document.documentElement.style.overflow !== "hidden",
      }}
    >
      {children}
    </ReactLenis>
  );
}