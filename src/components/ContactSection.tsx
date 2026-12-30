"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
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
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";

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
  const prefersReducedMotion = usePrefersReducedMotion();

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
    <section id="contact" className="scroll-mt-20 border-t border-line bg-base-deep py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <RevealSection className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <p className="meta-mono mb-4"><span className="text-accent">05 /</span> Contact</p>
            <h2 className="section-heading">Start a conversation</h2>
            <p className="text-sm sm:text-base leading-6 text-txt-secondary mt-3 max-w-[42ch]">
              Available for freelance Java and Spring Boot work, Sterling OMS consulting, and backend engineering roles.
            </p>
          </div>

          <div className="border-t border-b border-line divide-y divide-line">
            <div className="py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <EnvelopeSimple size={16} weight="regular" className="text-txt-muted shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm text-txt-primary hover:text-accent-soft transition-colors duration-150 truncate"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary-sm h-8 px-2.5 shrink-0"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={12} weight="regular" className="text-sem-ok" aria-hidden="true" />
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
              className="py-4 flex items-center gap-3 text-sm text-txt-primary hover:text-accent-soft transition-colors duration-150 tabular-nums"
            >
              <Phone size={16} weight="regular" className="text-txt-muted shrink-0" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>

            <div className="py-4 flex items-center justify-between gap-3">
              <span className="text-sm text-txt-secondary">{PROFILE.city}</span>
              <span className="meta-mono">IST and US hours</span>
            </div>
          </div>

          <div>
            <button type="button" onClick={downloadVCard} className="btn-secondary w-full sm:w-auto">
              <AddressBook size={16} weight="regular" aria-hidden="true" />
              Save contact card (.vcf)
            </button>
          </div>
        </RevealSection>

        <RevealSection className="lg:col-span-7 bento-card p-5 sm:p-8" delay={0.05}>
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-txt-primary mb-2">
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
                  className={`field-base ${errors.name ? "!border-sem-err" : ""}`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sem-err">
                    <Warning size={14} weight="regular" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-txt-primary mb-2">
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
                  className={`field-base ${errors.email ? "!border-sem-err" : ""}`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sem-err">
                    <Warning size={14} weight="regular" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-txt-primary mb-2">Topic</span>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((option) => {
                  const active = topic === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      aria-pressed={active}
                      className={`relative rounded-md border px-3 h-9 text-xs transition-colors duration-150 ${
                        active
                          ? "border-txt-primary text-base-deep font-medium"
                          : "border-line-strong bg-base-deep text-txt-secondary hover:text-txt-primary hover:border-line-bright"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-topic-pill"
                          transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: BASE_EASE }}
                          className="absolute inset-0 rounded-[5px] bg-txt-primary"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-txt-primary mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share the scope, timeline, or role details"
                className={`field-base resize-y ${errors.message ? "!border-sem-err" : ""}`}
              />
              {errors.message && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-sem-err">
                  <Warning size={14} weight="regular" aria-hidden="true" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
                {status === "submitting" ? "Preparing message" : "Send message"}
              </button>
              <span className="meta-mono text-center sm:text-right">Replies within one business day</span>
            </div>

            {status === "success" && (
              <div
                role="status"
                className="rounded-lg border border-sem-ok/30 bg-sem-ok/10 px-3.5 py-3 text-xs text-sem-ok flex items-start gap-2"
              >
                <Check size={16} weight="regular" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-sem-err/30 bg-sem-err/10 px-3.5 py-3 text-xs text-sem-err flex items-start gap-2"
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
