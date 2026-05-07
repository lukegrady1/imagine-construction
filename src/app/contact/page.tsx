"use client";

import { useState, FormEvent } from "react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { PhoneLink } from "@/components/PhoneLink";
import { Button } from "@/components/Button";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    projectType: "",
    timeline: "",
    budget: "",
    message: "",
    _honeypot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.city.trim()) errs.city = "Town/city is required";
    if (!form.projectType) errs.projectType = "Select a project type";
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (form._honeypot) return; // bot trap

    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("submitting");

    const webhookUrl =
      process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ??
      "https://hooks.example.com/placeholder";

    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          city: form.city,
          projectType: form.projectType,
          timeline: form.timeline,
          budget: form.budget,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error("Network error");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  const projectTypes = [
    "Kitchen",
    "Bathroom",
    "Interior",
    "Exterior",
    "Not sure yet",
  ];

  const timelines = [
    "As soon as possible",
    "1 - 3 months",
    "3 - 6 months",
    "6+ months",
    "Just exploring",
  ];

  const budgets = [
    "Under $25k",
    "$25k - $50k",
    "$50k - $100k",
    "$100k - $200k",
    "$200k+",
    "Not sure yet",
  ];

  return (
    <main className="bg-bone">
      {/* ── Hero ── */}
      <section className="px-6 pt-36 pb-16 md:pt-44 md:pb-20 max-w-5xl mx-auto text-center">
        <SectionEyebrow>Contact</SectionEyebrow>
        <h1 className="font-display text-4xl md:text-6xl text-ink mt-4 leading-tight">
          Let&rsquo;s talk about your project.
        </h1>
        <p className="mt-6 text-stone font-body text-lg max-w-2xl mx-auto">
          Every project starts with a free in-home consultation. Tell us what
          you&rsquo;re thinking and we&rsquo;ll take it from there.
        </p>
      </section>

      {/* ── Two-column layout ── */}
      <section className="max-w-6xl mx-auto px-6 pb-28 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-10 lg:pr-8">
          {/* Phone */}
          <div>
            <p className="font-body text-sm text-stone uppercase tracking-wider mb-2">
              Call or text
            </p>
            <p className="font-display text-2xl md:text-3xl text-ink">
              <PhoneLink className="hover:text-brass-deep transition-colors" />
            </p>
          </div>

          {/* Email */}
          <div>
            <p className="font-body text-sm text-stone uppercase tracking-wider mb-2">
              Email
            </p>
            <a
              href="mailto:luke@imagineconstruction.net"
              className="font-body text-lg text-ink hover:text-brass-deep transition-colors"
            >
              luke@imagineconstruction.net
            </a>
          </div>

          {/* Location */}
          <div>
            <p className="font-body text-sm text-stone uppercase tracking-wider mb-2">
              Based in
            </p>
            <p className="font-body text-lg text-ink">Sterling, MA</p>
            <p className="font-body text-sm text-stone mt-1">
              Serving most of Massachusetts
            </p>
          </div>

          {/* Simplified MA Outline */}
          <div className="pt-4">
            <svg
              viewBox="0 0 200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-48 text-hairline"
              aria-label="Massachusetts outline"
            >
              <path
                d="M10 65 Q15 58 25 55 Q35 50 50 48 Q60 46 75 44 Q85 42 95 40 Q105 38 115 37 Q125 36 135 38 Q140 39 145 42 L155 45 Q160 47 163 50 L170 48 Q175 45 180 46 Q185 47 183 52 Q180 56 175 55 L168 54 Q165 56 160 58 Q155 60 150 62 L145 65 Q140 68 135 70 Q125 74 115 76 Q105 78 95 77 Q85 76 75 74 Q65 72 55 70 Q45 68 35 67 Q25 66 15 67 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Sterling dot */}
              <circle cx="120" cy="52" r="3" className="fill-brass" />
              <text
                x="126"
                y="50"
                className="fill-stone text-[7px] font-body"
              >
                Sterling
              </text>
            </svg>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 pt-2">
            {[
              {
                label: "Facebook",
                href: "https://facebook.com/imagineconstruction",
                icon: (
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                ),
              },
              {
                label: "Instagram",
                href: "https://instagram.com/imagineconstruction",
                icon: (
                  <>
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    />
                    <circle cx="12" cy="12" r="5" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </>
                ),
              },
              {
                label: "Google",
                href: "https://g.page/imagineconstruction",
                icon: (
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 14.3a6 6 0 1 1 0-8.6L14.6 9.4a3.5 3.5 0 1 0 0 5.2z" />
                ),
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-stone hover:text-brass-deep transition-colors"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7 lg:col-start-6">
          {status === "success" ? (
            <div className="bg-paper border border-hairline rounded-2xl p-12 text-center">
              <h2 className="font-display text-3xl text-ink mb-4">
                Thank you.
              </h2>
              <p className="font-body text-stone text-lg max-w-md mx-auto">
                We&rsquo;ll be in touch within one business day to schedule your
                free consultation.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-0"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="_honeypot"
                value={form._honeypot}
                onChange={(e) => update("_honeypot", e.target.value)}
                className="absolute -left-[9999px] opacity-0"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Text Inputs */}
              {[
                { field: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
                { field: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
                { field: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { field: "city", label: "Town / City", type: "text", required: true, autoComplete: "address-level2" },
              ].map(({ field, label, type, required, autoComplete }) => (
                <div key={field} className="relative group">
                  <input
                    id={field}
                    type={type}
                    name={field}
                    autoComplete={autoComplete}
                    required={required}
                    value={form[field as keyof typeof form]}
                    onChange={(e) => update(field, e.target.value)}
                    placeholder=" "
                    className={`peer w-full h-14 bg-transparent border-0 border-b font-body text-ink text-base pt-5 pb-1 px-0 outline-none transition-colors placeholder-transparent ${
                      errors[field]
                        ? "border-red-500"
                        : "border-hairline focus:border-brass"
                    }`}
                  />
                  <label
                    htmlFor={field}
                    className="absolute left-0 top-4 font-body text-sm text-stone transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-brass peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs"
                  >
                    {label}
                    {required && " *"}
                  </label>
                  {errors[field] && (
                    <p className="font-body text-xs text-red-500 mt-1">
                      {errors[field]}
                    </p>
                  )}
                </div>
              ))}

              {/* Project Type Radio Chips */}
              <fieldset className="pt-8 pb-4">
                <legend className="font-body text-sm text-stone mb-3">
                  Project type *
                </legend>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((pt) => (
                    <label
                      key={pt}
                      className={`inline-flex items-center px-4 py-2 rounded-full border font-body text-sm cursor-pointer transition-colors ${
                        form.projectType === pt
                          ? "border-brass bg-brass/10 text-ink"
                          : "border-hairline text-stone hover:border-stone"
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value={pt}
                        checked={form.projectType === pt}
                        onChange={(e) => update("projectType", e.target.value)}
                        className="sr-only"
                      />
                      {pt}
                    </label>
                  ))}
                </div>
                {errors.projectType && (
                  <p className="font-body text-xs text-red-500 mt-2">
                    {errors.projectType}
                  </p>
                )}
              </fieldset>

              {/* Select: Timeline */}
              <div className="relative group pt-2">
                <select
                  id="timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className="peer w-full h-14 bg-transparent border-0 border-b border-hairline font-body text-ink text-base pt-5 pb-1 px-0 outline-none transition-colors focus:border-brass appearance-none cursor-pointer"
                >
                  <option value="">Select...</option>
                  {timelines.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <label
                  htmlFor="timeline"
                  className="absolute left-0 top-3 font-body text-xs text-stone pointer-events-none"
                >
                  Estimated timeline
                </label>
                <svg
                  className="absolute right-0 top-7 w-4 h-4 text-stone pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </div>

              {/* Select: Budget */}
              <div className="relative group pt-2">
                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className="peer w-full h-14 bg-transparent border-0 border-b border-hairline font-body text-ink text-base pt-5 pb-1 px-0 outline-none transition-colors focus:border-brass appearance-none cursor-pointer"
                >
                  <option value="">Select...</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <label
                  htmlFor="budget"
                  className="absolute left-0 top-3 font-body text-xs text-stone pointer-events-none"
                >
                  Estimated budget
                </label>
                <svg
                  className="absolute right-0 top-7 w-4 h-4 text-stone pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M6 9l6 6 6-6"
                  />
                </svg>
              </div>

              {/* Textarea */}
              <div className="relative group pt-4">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-hairline font-body text-ink text-base pt-6 pb-2 px-0 outline-none transition-colors resize-none focus:border-brass placeholder-transparent"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 top-6 font-body text-sm text-stone transition-all duration-200 pointer-events-none peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-brass peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Tell us about your project
                </label>
              </div>

              {/* Error state */}
              {status === "error" && (
                <p className="font-body text-sm text-red-500 pt-4">
                  Something went wrong. Please try again or call us directly.
                </p>
              )}

              {/* Submit */}
              <div className="pt-10">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full h-14 bg-brass hover:bg-brass-deep text-paper font-body text-base tracking-wide rounded-full transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting"
                    ? "Sending..."
                    : "Request my free consultation \u2192"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
