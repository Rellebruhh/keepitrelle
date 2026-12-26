export const MAX_LENGTHS = {
  name: 120,
  email: 180,
  subject: 200,
  message: 4000,
} as const;

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export type ContactField = keyof typeof MAX_LENGTHS;
export type FieldErrors = Partial<Record<ContactField, string>>;

export interface FieldValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validatePayload(
  raw: unknown,
): { ok: true; data: FieldValues } | { ok: false; fieldErrors: FieldErrors } {
  const record =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};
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

  if (/[\r\n]/.test(subject))
    fieldErrors.subject = "Use a single line for the subject.";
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
