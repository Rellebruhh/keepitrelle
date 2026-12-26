import { NextResponse } from "next/server";

const MAX_LENGTHS = {
  name: 120,
  email: 180,
  subject: 200,
  message: 4000,
} as const;

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

type ContactField = keyof typeof MAX_LENGTHS;
type FieldErrors = Partial<Record<ContactField, string>>;

interface ValidatedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function validatePayload(raw: unknown):
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false; fieldErrors: FieldErrors } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      fieldErrors: {
        name: "Please enter your name.",
        email: "Please enter your email address.",
        subject: "Please enter a subject.",
        message: "Please enter a message.",
      },
    };
  }

  const record = raw as Record<string, unknown>;
  const fieldErrors: FieldErrors = {};

  const readField = (field: ContactField, label: string): string => {
    const value = record[field];
    if (value === undefined || value === null) {
      fieldErrors[field] = `${label} is required.`;
      return "";
    }
    if (typeof value !== "string") {
      fieldErrors[field] = `${label} must be text.`;
      return "";
    }
    const trimmed = value.trim();
    if (!trimmed) {
      fieldErrors[field] = `${label} is required.`;
      return "";
    }
    if (trimmed.length > MAX_LENGTHS[field]) {
      fieldErrors[field] =
        `${label} must be ${MAX_LENGTHS[field]} characters or fewer.`;
      return "";
    }
    return trimmed;
  };

  const name = readField("name", "Name");
  const email = readField("email", "Email");
  const subject = readField("subject", "Subject");
  const message = readField("message", "Message");

  if (email && !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please submit valid JSON.",
      },
      { status: 400 },
    );
  }

  const result = validatePayload(body);

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: result.fieldErrors,
      },
      { status: 400 },
    );
  }

  // ---------------------------------------------------------------------------
  // Live email delivery (Vercel-ready)
  // Uncomment ONE of the blocks below and set the matching environment
  // variables in your Vercel project settings to enable live delivery.
  //
  // Option A: Resend (https://resend.com)
  //   Env vars: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
  //
  // const resendKey = process.env.RESEND_API_KEY;
  // if (resendKey && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL) {
  //   const safeSubject = result.data.subject.replace(/[\r\n]+/g, " ");
  //   const resendRes = await fetch("https://api.resend.com/emails", {
  //     method: "POST",
  //     headers: {
  //       Authorization: `Bearer ${resendKey}`,
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify({
  //       from: process.env.CONTACT_FROM_EMAIL,
  //       to: [process.env.CONTACT_TO_EMAIL],
  //       reply_to: result.data.email,
  //       subject: `[Portfolio] ${safeSubject}`,
  //       text: `From: ${result.data.name} <${result.data.email}>\n\n${result.data.message}`,
  //     }),
  //   });
  //   if (!resendRes.ok) {
  //     return NextResponse.json(
  //       { ok: false, error: "Unable to send your message right now. Please try email directly." },
  //       { status: 502 },
  //     );
  //   }
  //   return NextResponse.json({ ok: true, mode: "resend", message: "Message sent. Thank you for reaching out." });
  // }
  //
  // Option B: Formspree (https://formspree.io)
  //   Env var: FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/yourFormId)
  //
  // const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  // if (formspreeEndpoint) {
  //   const fsRes = await fetch(formspreeEndpoint, {
  //     method: "POST",
  //     headers: { Accept: "application/json", "Content-Type": "application/json" },
  //     body: JSON.stringify(result.data),
  //   });
  //   if (!fsRes.ok) {
  //     return NextResponse.json(
  //       { ok: false, error: "Unable to send your message right now. Please try email directly." },
  //       { status: 502 },
  //     );
  //   }
  //   return NextResponse.json({ ok: true, mode: "formspree", message: "Message sent. Thank you for reaching out." });
  // }
  // ---------------------------------------------------------------------------

  // Placeholder stub response until a mail provider is configured above.
  return NextResponse.json(
    {
      ok: true,
      mode: "stub",
      message:
        "Message validated. Connect RESEND_API_KEY or FORMSPREE_ENDPOINT in src/app/api/contact/route.ts to enable live delivery.",
    },
    { status: 200 },
  );
}
