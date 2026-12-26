"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  AtSign,
  Briefcase,
  Camera,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileDown,
  Globe,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  PlayCircle,
  RotateCcw,
  Send,
} from "lucide-react";

import { siteConfig, type SocialLink } from "@/data/site";
import { cn } from "@/lib/utils";

type ContactField = "name" | "email" | "subject" | "message";
type FieldValues = Record<ContactField, string>;
type FieldErrors = Partial<Record<ContactField, string>>;

interface ContactApiResponse {
  ok: boolean;
  mode?: string;
  message?: string;
  error?: string;
  fieldErrors?: FieldErrors;
}

const MAX_LENGTHS: Record<ContactField, number> = {
  name: 120,
  email: 180,
  subject: 200,
  message: 4000,
};

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const INITIAL_VALUES: FieldValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function validateClient(values: FieldValues): FieldErrors {
  const errors: FieldErrors = {};

  const checkRequired = (field: ContactField, label: string) => {
    const trimmed = values[field].trim();
    if (!trimmed) {
      errors[field] = `${label} is required.`;
      return "";
    }
    if (trimmed.length > MAX_LENGTHS[field]) {
      errors[field] =
        `${label} must be ${MAX_LENGTHS[field]} characters or fewer.`;
      return "";
    }
    return trimmed;
  };

  checkRequired("name", "Name");
  const email = checkRequired("email", "Email");
  checkRequired("subject", "Subject");
  checkRequired("message", "Message");

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

function buildMailtoHref(recipient: string, values: Partial<FieldValues>) {
  const params = new URLSearchParams();
  const subject = values.subject?.trim();
  const message = values.message?.trim();
  const name = values.name?.trim();
  const email = values.email?.trim();

  if (subject) {
    params.set("subject", subject);
  }

  const bodyLines: string[] = [];
  if (message) {
    bodyLines.push(message);
  }
  if (name || email) {
    if (bodyLines.length > 0) bodyLines.push("");
    const sender = [name, email ? `<${email}>` : ""].filter(Boolean).join(" ");
    bodyLines.push(`— ${sender}`);
  }

  if (bodyLines.length > 0) {
    params.set("body", bodyLines.join("\n"));
  }

  const query = params.toString().replace(/\+/g, "%20");
  return query ? `mailto:${recipient}?${query}` : `mailto:${recipient}`;
}

function getPlatformIcon(platform: SocialLink["platform"]) {
  switch (platform) {
    case "github":
      return Code2;
    case "linkedin":
      return Briefcase;
    case "facebook":
      return Globe;
    case "youtube":
      return PlayCircle;
    case "instagram":
      return Camera;
    case "scholar":
      return GraduationCap;
    case "email":
      return Mail;
    case "x":
      return AtSign;
  }
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea selection copy.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

const inputBaseClass =
  "w-full rounded-lg border bg-obsidian/80 px-4 py-3 text-sm text-bone placeholder:text-muted-text transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60";

export function ContactView() {
  const [values, setValues] = useState<FieldValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    mode: string;
    message: string;
    submitted: FieldValues;
  } | null>(null);

  const [copyState, setCopyState] = useState<{
    email: string | null;
    status: "idle" | "copied" | "error";
  }>({ email: null, status: "idle" });
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (targetEmail: string) => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    const ok = await copyTextWithFallback(targetEmail);
    setCopyState({ email: targetEmail, status: ok ? "copied" : "error" });

    copyTimerRef.current = setTimeout(() => {
      setCopyState({ email: null, status: "idle" });
      copyTimerRef.current = null;
    }, 2200);
  };

  const handleFieldChange = (field: ContactField, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (formError) {
      setFormError(null);
    }
  };

  const focusFirstError = (errors: FieldErrors) => {
    const order: ContactField[] = ["name", "email", "subject", "message"];
    const first = order.find((key) => errors[key]);
    if (first) {
      const el = document.getElementById(`contact-${first}`);
      el?.focus();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError("Please check the highlighted fields.");
      focusFirstError(clientErrors);
      return;
    }

    const snapshot: FieldValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok) {
        const serverErrors = data?.fieldErrors ?? {};
        if (Object.keys(serverErrors).length > 0) {
          setFieldErrors(serverErrors);
          focusFirstError(serverErrors);
        }
        setFormError(
          data?.error ??
            "Something went wrong while sending your message. Please try again or use your email client directly.",
        );
        return;
      }

      const mode = data.mode ?? "live";
      setConfirmation({
        mode,
        message:
          data.message ??
          (mode === "stub"
            ? "Message validated. Connect RESEND_API_KEY or FORMSPREE_ENDPOINT in src/app/api/contact/route.ts to enable live delivery."
            : "Your message has been delivered. Thank you for reaching out."),
        submitted: snapshot,
      });

      if (mode !== "stub") {
        setValues(INITIAL_VALUES);
      }
    } catch {
      setFormError(
        "Unable to reach the contact endpoint right now. Please try again or open your mail client directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const draftMailtoHref = buildMailtoHref(siteConfig.email, values);
  const resumeHref = siteConfig.resumeUrl;
  const isExternalResume = Boolean(
    resumeHref && /^https?:\/\//i.test(resumeHref),
  );

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left column: Direct outreach + Profiles */}
      <motion.aside
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="space-y-6 lg:col-span-5"
        aria-label="Direct contact details and profiles"
      >
        <div className="kindled-card rounded-xl p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
              Direct Channel
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ash-text">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  siteConfig.availability.active
                    ? "bg-ember ring-4 ring-ember/15"
                    : "bg-muted-text",
                )}
                aria-hidden="true"
              />
              {siteConfig.availability.active ? "Available" : "Limited"}
            </span>
          </div>

          <div className="mt-5 space-y-2.5 text-sm">
            <p className="text-bone">{siteConfig.availability.label}</p>
            <p className="inline-flex items-center gap-2 text-ash-text">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-rune-gold/80"
                aria-hidden="true"
              />
              <span>{siteConfig.location}</span>
            </p>
          </div>

          <div className="my-6 border-t border-hairline" />

          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-text">
              Emails
            </p>
            {[
              { label: "Primary", address: siteConfig.email },
              ...(siteConfig.secondaryEmail
                ? [{ label: "Academic · UP", address: siteConfig.secondaryEmail }]
                : []),
            ].map(({ label, address }) => {
              const isCopied =
                copyState.status === "copied" && copyState.email === address;
              return (
                <div
                  key={address}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-obsidian/70 px-4 py-3"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-text">
                      {label}
                    </span>
                    <a
                      href={`mailto:${address}`}
                      className="break-all font-mono text-sm text-bone transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                    >
                      {address}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopyEmail(address)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian",
                      isCopied
                        ? "border-hairline-ember bg-ember/15 text-ember-glow"
                        : "border-hairline bg-ash text-ash-text hover:border-hairline-ember hover:text-bone",
                    )}
                    aria-label={
                      isCopied ? `${address} copied` : `Copy ${address}`
                    }
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-3.5 w-3.5 text-ember-glow" aria-hidden="true" />
                          Copied
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
            <p className="min-h-[1rem] text-xs text-muted-text" aria-live="polite">
              {copyState.status === "copied"
                ? `${copyState.email} copied to your clipboard.`
                : copyState.status === "error"
                  ? "Clipboard access unavailable. Select the email address to copy it manually."
                  : ""}
            </p>
          </div>

          {resumeHref && (
            <>
              <div className="my-5 border-t border-hairline" />
              <a
                href={resumeHref}
                download={!isExternalResume ? true : undefined}
                target={isExternalResume ? "_blank" : undefined}
                rel={isExternalResume ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-3 rounded-lg border border-hairline bg-obsidian/50 px-4 py-3 text-sm text-bone transition-colors duration-200 hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileDown
                    className="h-4 w-4 text-rune-gold transition-colors group-hover:text-ember-glow"
                    aria-hidden="true"
                  />
                  <span>Download Curriculum Vitae</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-text transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-glow"
                  aria-hidden="true"
                />
              </a>
            </>
          )}
        </div>

        {/* Social & Academic Profiles */}
        <div className="space-y-3">
          <h2 className="px-1 font-mono text-[11px] uppercase tracking-[0.22em] text-ash-text">
            Social &amp; Academic Profiles
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {siteConfig.socialLinks.map((link) => {
              const Icon = getPlatformIcon(link.platform);
              const isMailto =
                link.platform === "email" || link.href.startsWith("mailto:");
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  className="kindled-card group flex items-start justify-between gap-4 rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline bg-obsidian/80 text-ash-text transition-colors duration-200 group-hover:border-hairline-ember group-hover:text-ember-glow">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="font-serif text-lg font-medium leading-tight text-bone transition-colors group-hover:text-ember-glow">
                          {link.label}
                        </span>
                        <span className="truncate font-mono text-xs text-muted-text">
                          {link.handle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ash-text">
                        {link.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted-text transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember-glow"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </motion.aside>

      {/* Right column: Validated message form */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
        className="lg:col-span-7"
        aria-labelledby="contact-form-heading"
      >
        <div className="kindled-card rounded-xl p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {confirmation ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline-ember bg-ember/10 text-ember-glow">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
                    {confirmation.mode === "stub"
                      ? "Validated · Delivery Not Yet Connected"
                      : "Message Sent"}
                  </p>
                  <h2
                    id="contact-form-heading"
                    className="font-serif text-3xl font-medium tracking-tight text-bone"
                  >
                    {confirmation.mode === "stub" ? (
                      <>
                        Ready for{" "}
                        <span className="italic text-ember-glow">
                          delivery.
                        </span>
                      </>
                    ) : (
                      <>
                        Correspondence{" "}
                        <span className="italic text-ember-glow">
                          received.
                        </span>
                      </>
                    )}
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-ash-text">
                    {confirmation.mode === "stub"
                      ? "Your message validated cleanly, and this endpoint is wired and ready to connect to Resend or Formspree on Vercel. In the meantime, you can hand the exact subject and message straight to your mail client below."
                      : confirmation.message}
                  </p>
                </div>

                {confirmation.mode === "stub" && (
                  <div className="rounded-lg border border-hairline bg-obsidian/70 p-4 text-xs leading-relaxed text-muted-text">
                    <span className="font-mono text-ash-text">API response:</span>{" "}
                    {confirmation.message}
                  </div>
                )}

                <div className="rounded-lg border border-hairline bg-obsidian/50 p-4 text-sm">
                  <dl className="space-y-2">
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-text">
                        From
                      </dt>
                      <dd className="text-bone">
                        {confirmation.submitted.name}{" "}
                        <span className="text-ash-text">
                          &lt;{confirmation.submitted.email}&gt;
                        </span>
                      </dd>
                    </div>
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-text">
                        Subject
                      </dt>
                      <dd className="text-bone">
                        {confirmation.submitted.subject}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {confirmation.mode === "stub" && (
                    <a
                      href={buildMailtoHref(
                        siteConfig.email,
                        confirmation.submitted,
                      )}
                      className="inline-flex items-center gap-2 rounded-lg bg-ember px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in mail client
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-transparent px-4 py-2.5 text-sm text-bone transition-colors hover:border-hairline-ember hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {confirmation.mode === "stub"
                      ? "Back to form"
                      : "Send another message"}
                  </button>

                  {confirmation.mode === "stub" && (
                    <button
                      type="button"
                      onClick={() => {
                        setValues(INITIAL_VALUES);
                        setConfirmation(null);
                      }}
                      className="px-2 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-text transition-colors hover:text-ash-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
                    >
                      Clear draft
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="space-y-2 border-b border-hairline pb-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rune-gold">
                    Dispatch
                  </p>
                  <h2
                    id="contact-form-heading"
                    className="font-serif text-3xl font-medium tracking-tight text-bone"
                  >
                    Send a <span className="italic text-ember-glow">note.</span>
                  </h2>
                  <p className="text-sm leading-relaxed text-ash-text">
                    Share context on a project, research inquiry, or role. All
                    fields are required.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex flex-col gap-3 rounded-lg border border-hairline-ember bg-ember/10 p-4 text-sm text-bone sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ember-glow"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed">{formError}</p>
                    </div>
                    <a
                      href={draftMailtoHref}
                      className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ember-glow underline decoration-ember/50 underline-offset-4 transition-colors hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      Mail client
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash-text"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={MAX_LENGTHS.name}
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        fieldErrors.name
                          ? "border-ember/80 focus-visible:border-ember"
                          : "border-hairline hover:border-hairline-ember focus-visible:border-ember/70",
                      )}
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        className="flex items-center gap-1.5 text-xs text-ember-glow"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash-text"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={MAX_LENGTHS.email}
                      required
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      className={cn(
                        inputBaseClass,
                        fieldErrors.email
                          ? "border-ember/80 focus-visible:border-ember"
                          : "border-hairline hover:border-hairline-ember focus-visible:border-ember/70",
                      )}
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        className="flex items-center gap-1.5 text-xs text-ember-glow"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash-text"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={MAX_LENGTHS.subject}
                    required
                    value={values.subject}
                    onChange={(e) =>
                      handleFieldChange("subject", e.target.value)
                    }
                    placeholder="Research collaboration, role inquiry, or question"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      fieldErrors.subject
                        ? "border-ember/80 focus-visible:border-ember"
                        : "border-hairline hover:border-hairline-ember focus-visible:border-ember/70",
                    )}
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      className="flex items-center gap-1.5 text-xs text-ember-glow"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.subject}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash-text"
                    >
                      Message
                    </label>
                    <span
                      className="font-mono text-[11px] text-muted-text"
                      aria-live="off"
                    >
                      {values.message.length} / {MAX_LENGTHS.message}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    maxLength={MAX_LENGTHS.message}
                    required
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    placeholder="A brief note on what you are building, exploring, or looking to discuss..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className={cn(
                      inputBaseClass,
                      "min-h-[156px] resize-y leading-relaxed",
                      fieldErrors.message
                        ? "border-ember/80 focus-visible:border-ember"
                        : "border-hairline hover:border-hairline-ember focus-visible:border-ember/70",
                    )}
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      className="flex items-center gap-1.5 text-xs text-ember-glow"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-w-[164px] items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 text-sm font-medium text-obsidian transition-colors duration-200 hover:bg-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send message
                      </>
                    )}
                  </button>

                  <a
                    href={draftMailtoHref}
                    className="inline-flex items-center gap-1.5 text-xs text-ash-text transition-colors hover:text-ember-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-ash"
                  >
                    <span>Prefer your mail app?</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </div>
  );
}
