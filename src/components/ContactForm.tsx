"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/(site)/contact/actions";
import type { NavCategory } from "@/lib/util";

const initial: EnquiryState = { status: "idle", errors: {} };

export function ContactForm({ categories, email }: { categories: NavCategory[]; email: string }) {
  const params = useSearchParams();
  const [picked, setPicked] = useState<string[]>(() => {
    const valid = new Set(categories.flatMap((c) => c.services.map((s) => s.slug)));
    return (params.get("services") ?? "").split(",").filter((s) => valid.has(s));
  });
  const [state, action, pending] = useActionState(submitEnquiry, initial);

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-[22px] bg-mist p-8">
        <h2 className="text-3xl font-bold">Enquiry sent</h2>
        <p className="mt-3 text-lg text-slate">
          Thanks. We have your details and will reply by email with a plan and a quote.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" error={state.errors.name} />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          error={state.errors.email}
        />
        <Field label="Phone or WhatsApp" name="phone" type="tel" autoComplete="tel" optional />
        <Field label="Business name" name="company" autoComplete="organization" optional />
      </div>

      {/* Left empty by people; filled in by spam bots. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="services" value={picked.join(",")} />

      <fieldset>
        <legend className="font-display font-semibold">What do you need?</legend>
        <div className="mt-3 space-y-3">
          {categories.map((c) => (
            <div key={c.slug} className="flex flex-wrap gap-2">
              {c.services.map((s) => {
                const on = picked.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s.slug)}
                    className={`min-h-10 rounded-full px-3.5 py-1.5 text-[0.93rem] font-medium transition-colors active:scale-[0.97] ${
                      on ? "bg-green text-white" : "bg-mist text-ink hover:bg-line"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="font-display font-semibold">
          About the project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!state.errors.message}
          aria-describedby={state.errors.message ? "message-error" : undefined}
          className="field mt-2"
        />
        {state.errors.message && (
          <p id="message-error" className="mt-1.5 text-sm font-medium text-red-700">
            {state.errors.message}
          </p>
        )}
      </div>

      <div>
        <button type="submit" disabled={pending} className="btn btn-primary w-full sm:w-auto">
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="mt-3 font-medium text-red-700">
            {state.message ?? `The enquiry could not be sent. Email us at ${email} instead.`}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  optional = false,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-display font-semibold">
        {label}
        {optional && <span className="font-sans font-normal text-slate"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="field mt-2"
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
