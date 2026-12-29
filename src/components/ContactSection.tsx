"use client";

import { useState, type FormEvent } from "react";
import {
  AddressBook,
  Check,
  Copy,
  EnvelopeSimple,
  Phone,
  Warning,
} from "@phosphor-icons/react";
import { PROFILE } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { RevealSection } from "./MotionPrimitives";

const TOPICS = [
  "Freelance backend build",
  "Sterling OMS consulting",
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
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Enter your name so I know who to reply to";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address";
    }
    if (message.trim().length < 12) {
      next.message = "Add a short sentence about the project or role";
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
        setStatusMessage(`Message sent to ${PROFILE.name}. Expect a reply within one business day.`);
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
    <section id="contact" className="scroll-mt-16 rule-t bg-paper py-24 sm:py-28 px-6">
      <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <RevealSection className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              <p className="meta-label">Contact</p>
            </div>
            <h2 className="editorial-section">Start a conversation</h2>
            <p className="text-[15px] leading-[24px] text-ink-secondary mt-3 max-w-[42ch]">
              Available for freelance Java and Spring Boot work, Sterling OMS consulting, and backend engineering roles.
            </p>
          </div>

          <div className="rule-t rule-b divide-y divide-ink-rule">
            <div className="py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <EnvelopeSimple size={16} weight="regular" className="text-ink-muted shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[14px] text-ink hover:text-signal transition-colors duration-150 truncate"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-paper-sm h-7 px-2.5 text-[12px] shrink-0"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={12} weight="regular" className="text-signal-ok" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} weight="regular" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="py-4 flex items-center gap-3 text-[14px] text-ink hover:text-signal transition-colors duration-150 tabular-nums"
            >
              <Phone size={16} weight="regular" className="text-ink-muted shrink-0" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>

            <div className="py-4 flex items-center justify-between gap-3">
              <span className="text-[14px] text-ink-secondary">{PROFILE.city}</span>
              <span className="meta-label">IST and US hours</span>
            </div>
          </div>

          <div>
            <button type="button" onClick={downloadVCard} className="btn-paper">
              <AddressBook size={16} weight="regular" aria-hidden="true" />
              Save contact card (.vcf)
            </button>
          </div>
        </RevealSection>

        <RevealSection
          className="lg:col-span-7 rounded-xl border border-ink-ruleStrong bg-paper-bright p-6 sm:p-8"
          delay={0.05}
        >
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-medium text-ink mb-2">
                  Name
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
                  className={`field-paper ${errors.name ? "!border-signal-err" : ""}`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-signal-err">
                    <Warning size={14} weight="regular" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-medium text-ink mb-2">
                  Email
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
                  className={`field-paper ${errors.email ? "!border-signal-err" : ""}`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-signal-err">
                    <Warning size={14} weight="regular" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-[13px] font-medium text-ink mb-2">Topic</span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((option) => {
                  const active = topic === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      aria-pressed={active}
                      className={`rounded-md border px-3 h-8 text-[13px] transition-colors duration-150 ${
                        active
                          ? "border-ink bg-ink text-paper font-medium"
                          : "border-ink-ruleStrong bg-paper text-ink-secondary hover:text-ink hover:bg-paper-subtle"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[13px] font-medium text-ink mb-2">
                Message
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
                placeholder="Share the scope, timeline, or role details"
                className={`field-paper resize-y ${errors.message ? "!border-signal-err" : ""}`}
              />
              {errors.message && (
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-signal-err">
                  <Warning size={14} weight="regular" aria-hidden="true" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button type="submit" disabled={status === "submitting"} className="btn-ink">
                {status === "submitting" ? "Preparing message" : "Send message"}
              </button>
              <span className="meta-label">Replies within one business day</span>
            </div>

            {status === "success" && (
              <div
                role="status"
                className="rounded-lg border border-signal-ok/30 bg-signal-ok/10 px-3.5 py-3 text-[13px] text-signal-ok flex items-start gap-2"
              >
                <Check size={16} weight="regular" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-signal-err/30 bg-signal-err/10 px-3.5 py-3 text-[13px] text-signal-err flex items-start gap-2"
              >
                <Warning size={16} weight="regular" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}
          </form>
        </RevealSection>
      </div>
    </section>
  );
}
