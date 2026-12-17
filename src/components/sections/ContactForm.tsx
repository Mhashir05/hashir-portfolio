"use client";

import { useState, type FormEvent } from "react";
import { InkButton } from "@/components/ui/elias-author-hero";

type Status = "idle" | "sending" | "sent" | "error";

const MESSAGES: Record<Status, string> = {
  idle: "",
  sending: "Sending your message…",
  sent: "Thanks, your message is on its way. I'll reply soon.",
  error: "Something went wrong. Please try again or email me directly.",
};

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website") ?? "",
        }),
      });

      if (!response.ok) throw new Error("Request failed");

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="ea-form" onSubmit={handleSubmit}>
      <label className="ea-field">
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" required maxLength={100} />
      </label>
      <label className="ea-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className="ea-field">
        <span>Message</span>
        <textarea name="message" rows={5} required maxLength={4000} />
      </label>
      <label className="ea-honeypot" aria-hidden>
        <span>Website</span>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="ea-form-footer">
        <InkButton label={status === "sending" ? "Sending" : "Send message"} type="submit" disabled={status === "sending"} />
        <p role="status" aria-live="polite" className={status === "error" ? "ea-form-status is-error" : "ea-form-status"}>
          {MESSAGES[status]}
        </p>
      </div>
    </form>
  );
}
