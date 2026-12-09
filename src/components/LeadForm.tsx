"use client";

import { useState } from "react";

const projectTypes = ["Kitchen", "Bathroom", "Interior", "Exterior", "Other"];

interface LeadFormProps {
  title?: string;
  className?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full h-12 rounded-lg border border-hairline bg-paper px-4 text-ink placeholder:text-stone/60 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30 transition";

export function LeadForm({
  title = "Let’s build the space you’ve been imagining",
  className = "",
}: LeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.errors?.join(" ") || "Something went wrong. Please call us.");
        setStatus("error");
        return;
      }
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { event_category: "form", event_label: "lead_form" });
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please call us at (978) 660-3629.");
      setStatus("error");
    }
  }

  return (
    <div
      className={`rounded-3xl bg-paper p-6 sm:p-10 shadow-[0_30px_60px_-30px_rgba(14,42,71,0.45)] ${className}`}
    >
      <h2 className="font-display text-2xl sm:text-3xl text-ink leading-tight">{title}</h2>

      {status === "sent" ? (
        <div className="mt-6 rounded-xl bg-sky-soft p-6 text-ink" role="status">
          <p className="font-bold text-lg">Thanks, we got it.</p>
          <p className="mt-1 text-graphite">
            We&apos;ll reach out within one business day to set up your free in-home consultation.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4" noValidate={false}>
          <label className="block">
            <span className="text-sm font-medium text-graphite">
              Your name <span className="text-error">*</span>
            </span>
            <input name="name" required autoComplete="name" className={`${inputClass} mt-1.5`} />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-graphite">
              Phone number <span className="text-error">*</span>
            </span>
            <input name="phone" type="tel" required autoComplete="tel" className={`${inputClass} mt-1.5`} />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-graphite">
              Email address <span className="text-error">*</span>
            </span>
            <input name="email" type="email" required autoComplete="email" className={`${inputClass} mt-1.5`} />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-graphite">
              City / town <span className="text-error">*</span>
            </span>
            <input name="city" required autoComplete="address-level2" className={`${inputClass} mt-1.5`} />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-graphite">
              What are you looking to remodel? <span className="text-error">*</span>
            </span>
            <select name="projectType" required defaultValue="" className={`${inputClass} mt-1.5`}>
              <option value="" disabled>
                Select a project type
              </option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          {/* Honeypot */}
          <input
            type="text"
            name="hidden_company_field"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          {status === "error" && (
            <p className="sm:col-span-2 text-sm text-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="sm:col-span-2 mt-2 h-14 rounded-full bg-brass text-ink font-bold text-base shadow-[0_6px_20px_-8px_rgba(247,148,29,0.7)] hover:bg-[#FFA53A] transition disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Book My Free Consultation"}
          </button>
          <p className="sm:col-span-2 text-xs text-stone text-center">
            No pressure, no obligation. We never share your information.
          </p>
        </form>
      )}
    </div>
  );
}
