"use client";

// The contact form. It posts to the site's own Worker, which stores the
// message in D1; the status line tells the visitor whether it was stored.

import { useState } from "react";
import type { UiStrings } from "@/lib/ui-strings";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ strings }: { strings: UiStrings }) {
  const [state, setState] = useState<State>("idle");
  const [fieldError, setFieldError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!email) {
      setFieldError(strings.contactEmailRequired);
      return;
    }
    if (!message) {
      setFieldError(strings.contactMessageRequired);
      return;
    }

    setFieldError("");
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });
      if (!response.ok) {
        setState("error");
        return;
      }
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form className="contact-form" data-shipsite-contact onSubmit={onSubmit} noValidate>
      <label htmlFor="contact-email">{strings.contactEmailLabel}</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" required />

      <label htmlFor="contact-message">{strings.contactMessageLabel}</label>
      <textarea id="contact-message" name="message" rows={6} required />

      {fieldError ? (
        <p className="form-error" role="alert">
          {fieldError}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn btn-primary"
        aria-busy={state === "sending"}
        disabled={state === "sending"}
      >
        {state === "sending" ? strings.contactSending : strings.contactSubmit}
      </button>

      <p className="form-status" data-shipsite-status role="status" aria-live="polite">
        {state === "sending"
          ? strings.contactStatusSending
          : state === "sent"
            ? strings.contactStatusSent
            : state === "error"
              ? strings.contactStatusError
              : ""}
      </p>
    </form>
  );
}
