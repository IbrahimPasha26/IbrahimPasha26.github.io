"use client";

import { useState, type FormEvent } from "react";
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  Copy,
  Check,
  PaperPlaneTilt,
  WarningCircle,
  AddressBook,
} from "@phosphor-icons/react";
import { PROFILE } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { RevealSection } from "./MotionPrimitives";

const INQUIRY_TYPES = [
  "Freelance backend build",
  "IBM Sterling OMS support",
  "Full time role",
  "Collaboration",
];

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Enter your name so I know who to reply to.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (message.trim().length < 12) {
      next.message = "Share at least a short sentence about your project or role.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    if (PROFILE.formEndpoint) {
      try {
        const res = await fetch(PROFILE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            topic,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Request rejected");
        setStatus("success");
        setStatusMessage(`Transmission sent to ${PROFILE.name}. Reply within one business day.`);
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        setStatus("error");
        setStatusMessage(`Delivery failed. Email ${PROFILE.email} directly.`);
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("success");
    setStatusMessage(`Email draft prepared for ${PROFILE.email}. Send it from your mail app.`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 hud-divider relative py-20 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="hud-eyebrow mb-4">DIRECT_UPLINK</span>
              <h2 className="heading-2 text-white">
                Ready to build{" "}
                <span className="cyber-accent-text">something reliable</span>
              </h2>
              <p className="body-3 text-ink-muted mt-4 max-w-[44ch]">
                Available for freelance API development, IBM Sterling OMS collaboration, and backend engineering roles.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="hud-card p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan">
                    <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-xs text-white hover:text-cyber-cyan truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyber-cyan/25 bg-cyber-cyan/10 text-cyber-cyan hover:bg-cyber-cyan/20"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <Check size={15} weight="bold" className="text-cyber-emerald" />
                  ) : (
                    <Copy size={15} weight="bold" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="hud-card p-4 flex items-center gap-3 hover:border-cyber-emerald/40 transition-colors"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-emerald/35 bg-cyber-emerald/10 text-cyber-emerald">
                  <Phone size={18} weight="bold" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                    Direct line
                  </div>
                  <div className="font-mono text-xs text-white">{PROFILE.phone}</div>
                </div>
              </a>

              <div className="hud-card p-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-violet/35 bg-cyber-violet/15 text-[#C4B5FD]">
                  <MapPin size={18} weight="bold" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                    Node &amp; hours
                  </div>
                  <div className="font-mono text-xs text-white">{PROFILE.city}</div>
                  <div className="font-mono text-[11px] text-ink-muted">{PROFILE.hoursNote}</div>
                </div>
              </div>

              <button type="button" onClick={downloadVCard} className="btn-secondary w-full">
                <AddressBook size={16} weight="bold" className="text-cyber-cyan" aria-hidden="true" />
                SAVE CONTACT (.VCF)
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 hud-panel hud-corners p-5 sm:p-7">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="font-mono text-xs text-cyber-cyan block mb-2">
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Ananya Rao"
                    className={`term-input ${errors.name ? "!border-cyber-crimson" : ""}`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-cyber-crimson">
                      <WarningCircle size={13} weight="fill" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="font-mono text-xs text-cyber-cyan block mb-2">
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="ananya@company.com"
                    className={`term-input ${errors.email ? "!border-cyber-crimson" : ""}`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-cyber-crimson">
                      <WarningCircle size={13} weight="fill" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="font-mono text-xs text-cyber-cyan block mb-2">CHANNEL</span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((option) => {
                    const active = topic === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTopic(option)}
                        aria-pressed={active}
                        className={`rounded-lg border px-3 py-2 font-mono text-xs transition-all active:scale-[0.98] ${
                          active
                            ? "border-transparent text-[#02050E] font-semibold shadow-[0_0_20px_-6px_rgba(0,240,255,0.85)]"
                            : "border-white/15 bg-white/[0.03] text-ink-muted hover:text-white hover:border-cyber-cyan/40"
                        }`}
                        style={
                          active
                            ? { background: "linear-gradient(115deg, #00F0FF 0%, #8B5CF6 60%, #10F5A0 100%)" }
                            : undefined
                        }
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="font-mono text-xs text-cyber-cyan block mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share system scope, role details, or timeline."
                  className={`term-input resize-y ${errors.message ? "!border-cyber-crimson" : ""}`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-cyber-crimson">
                    <WarningCircle size={13} weight="fill" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button type="submit" disabled={status === "submitting"} className="btn-primary">
                  <PaperPlaneTilt size={15} weight="bold" aria-hidden="true" />
                  {status === "submitting" ? "TRANSMITTING..." : "SEND TRANSMISSION"}
                </button>
                <span className="font-mono text-[11px] text-ink-subtle">
                  Response within 1 business day
                </span>
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="rounded-xl border border-cyber-emerald/45 bg-cyber-emerald/10 p-3.5 font-mono text-xs text-cyber-emerald flex items-start gap-2"
                >
                  <Check size={15} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-cyber-crimson/45 bg-cyber-crimson/10 p-3.5 font-mono text-xs text-cyber-crimson flex items-start gap-2"
                >
                  <WarningCircle size={15} weight="fill" className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
