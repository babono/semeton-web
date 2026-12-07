"use client";

import { useActionState } from "react";
import { submitSupportRequest } from "./actions";
import { SUPPORT_TOPICS, type SupportFormState } from "./topics";

const initialState: SupportFormState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-deep ring-1 ring-deep/15 placeholder:text-deep/35 focus:ring-2 focus:ring-mint focus:outline-none aria-[invalid=true]:ring-red-400";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  );
}

export function SupportForm() {
  const [state, formAction, pending] = useActionState(submitSupportRequest, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-3xl bg-cream p-8 text-center ring-1 ring-deep/5">
        <p className="font-serif text-4xl text-deep italic">Suksma!</p>
        <p className="mt-3 text-deep/70">
          Thanks — your message is in. We’ll reply by email as soon as we can.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-deep">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v.name}
            aria-invalid={Boolean(e.name)}
            aria-describedby={e.name ? "name-error" : undefined}
            className={inputClass}
          />
          <FieldError id="name-error" message={e.name} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-deep">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v.email}
            aria-invalid={Boolean(e.email)}
            aria-describedby={e.email ? "email-error" : undefined}
            className={inputClass}
          />
          <FieldError id="email-error" message={e.email} />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="text-sm font-semibold text-deep">
          Topic
        </label>
        <select id="topic" name="topic" defaultValue={v.topic ?? SUPPORT_TOPICS[0]} className={inputClass}>
          {SUPPORT_TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-deep">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={5000}
          defaultValue={v.message}
          placeholder="What happened, and what did you expect?"
          aria-invalid={Boolean(e.message)}
          aria-describedby={e.message ? "message-error" : undefined}
          className={inputClass}
        />
        <FieldError id="message-error" message={e.message} />
      </div>

      <div>
        <label htmlFor="device" className="text-sm font-semibold text-deep">
          iPhone model &amp; iOS version <span className="font-normal text-deep/50">(optional)</span>
        </label>
        <input
          id="device"
          name="device"
          defaultValue={v.device}
          placeholder="e.g. iPhone 16, iOS 26.1"
          className={inputClass}
        />
      </div>

      {/* Honeypot for bots — hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-13 items-center justify-center rounded-full bg-ink px-8 font-semibold text-white transition-colors hover:bg-deep disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="text-sm text-deep/55">
        We’ll only use your details to reply. See the{" "}
        <a href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
