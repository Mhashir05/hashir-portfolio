import type { Metadata } from "next";
import { missingKeystaticEnv } from "@/lib/keystatic-status";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Content admin — Hashir Portfolio",
  robots: { index: false, follow: false, nocache: true },
};

function NotConfigured({ missing }: { missing: string[] }) {
  return (
    <main
      style={{
        maxWidth: 560,
        margin: "15vh auto",
        padding: "0 24px",
        fontFamily: "system-ui, sans-serif",
        lineHeight: 1.6,
        color: "#171412",
      }}
    >
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>The content admin is not configured yet</h1>
      <p>
        Keystatic runs in GitHub mode on the live site, and these environment variables are missing in this
        deployment:
      </p>
      <ul>
        {missing.map((name) => (
          <li key={name}>
            <code>{name}</code>
          </li>
        ))}
      </ul>
      <p>
        Add them in Vercel (Settings, Environment Variables) and redeploy. The public site is not affected. See{" "}
        <code>docs/CMS_GUIDE.md</code> for the steps.
      </p>
    </main>
  );
}

export default function KeystaticLayout() {
  const missing = missingKeystaticEnv();

  return (
    <html lang="en">
      <head>
        <style>{"html body { overflow: auto; }"}</style>
      </head>
      <body>{missing.length > 0 ? <NotConfigured missing={missing} /> : <KeystaticApp />}</body>
    </html>
  );
}
