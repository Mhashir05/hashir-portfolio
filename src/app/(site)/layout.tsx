import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import "../globals.css";
import RevealObserver from "@/components/RevealObserver";
import SmoothScroll from "@/components/SmoothScroll";
import { getProfile } from "@/lib/content";

const inter = Inter({
  variable: "--font-inter",
  weight: "900",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: "400",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = `${profile.name.first} ${profile.name.last}`;

  return {
    title: `${name} — ${profile.title}`,
    description: `Portfolio of ${name}, ${profile.title}, based in ${profile.location}.`,
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f4f0",
};

const REVEAL_SCRIPT = `(function () {
  var root = document.documentElement;
  root.classList.add("ea-reveal-ready");
  window.addEventListener("load", function () {
    window.setTimeout(function () {
      if (!root.classList.contains("ea-reveal-live")) root.classList.remove("ea-reveal-ready");
    }, 5000);
  });
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
      </head>
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
        <RevealObserver />
      </body>
    </html>
  );
}
