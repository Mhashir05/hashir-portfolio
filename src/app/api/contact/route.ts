import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT = "hashirn77@gmail.com";

const SENDER = "Portfolio Contact <onboarding@resend.dev>";

const MAX_BODY_BYTES = 10_000;

const LIMITS = { name: 100, email: 254, message: 4000 } as const;

const ALLOWED_KEYS = new Set(["name", "email", "message", "website"]);

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;

const MESSAGE_CONTROL_CHARACTERS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

const requestLog = new Map<string, number[]>();

type ContactInput = { name: string; email: string; message: string; website: string };

const reply = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const failure = (status: number) =>
  reply(status, { error: "Your message could not be sent. Please email me directly." });

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clientIp = (request: NextRequest) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

const isRateLimited = (ip: string) => {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);

  if (recent.length >= RATE_LIMIT.max) {
    requestLog.set(ip, recent);

    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  if (requestLog.size > 5000) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_LIMIT.windowMs)) requestLog.delete(key);
    }
  }

  return false;
};

const isSameOrigin = (request: NextRequest) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

const parseInput = (value: unknown): ContactInput | null => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;

  const record = value as Record<string, unknown>;

  if (Object.keys(record).some((key) => !ALLOWED_KEYS.has(key))) return null;

  const { name, email, message, website = "" } = record;

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return null;
  if (typeof website !== "string") return null;

  const input = { name: name.trim(), email: email.trim(), message: message.trim(), website };

  if (!input.name || input.name.length > LIMITS.name || CONTROL_CHARACTERS.test(input.name)) return null;
  if (input.email.length > LIMITS.email || !EMAIL_PATTERN.test(input.email)) return null;
  if (!input.message || input.message.length > LIMITS.message || MESSAGE_CONTROL_CHARACTERS.test(input.message)) {
    return null;
  }

  return input;
};

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return failure(403);

  if (!request.headers.get("content-type")?.startsWith("application/json")) return failure(415);

  if (isRateLimited(clientIp(request))) return failure(429);

  let raw: string;

  try {
    raw = await request.text();
  } catch {
    return failure(400);
  }

  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return failure(413);

  let body: unknown;

  try {
    body = JSON.parse(raw);
  } catch {
    return failure(400);
  }

  const input = parseInput(body);

  if (!input) return failure(400);

  if (input.website) return reply(200, { success: true });

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) return failure(503);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: SENDER,
      to: RECIPIENT,
      replyTo: input.email,
      subject: `New portfolio message from ${input.name}`,
      text: `Name: ${input.name}\nEmail: ${input.email}\n\nMessage:\n${input.message}`,
      html: [
        `<p><strong>Name:</strong> ${escapeHtml(input.name)}</p>`,
        `<p><strong>Email:</strong> ${escapeHtml(input.email)}</p>`,
        `<p><strong>Message:</strong></p>`,
        `<p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
      ].join(""),
    });

    if (error) {
      console.error("Contact email was rejected by the email service.");

      return failure(502);
    }

    return reply(200, { success: true });
  } catch {
    console.error("Contact email could not be sent.");

    return failure(502);
  }
}
