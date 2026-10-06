import type {
  ContactFieldErrors,
  ContactFieldKey,
  ContactFormData,
} from "./contact-schema";

const FALLBACK_ERROR = "Failed to send message. Please try again.";
const CONTACT_FIELD_KEYS: ContactFieldKey[] = [
  "fullName",
  "email",
  "phone",
  "referenceLink",
  "message",
];

interface ContactResponse {
  success?: boolean;
  error?: string;
  fieldErrors?: ContactFieldErrors;
}

export class ContactSubmissionError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors?: ContactFieldErrors
  ) {
    super(message);
    this.name = "ContactSubmissionError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseContactResponse(value: unknown): ContactResponse {
  if (!isRecord(value)) return {};

  const fieldErrors: ContactFieldErrors = {};
  if (isRecord(value.fieldErrors)) {
    for (const key of CONTACT_FIELD_KEYS) {
      const message = value.fieldErrors[key];
      if (typeof message === "string") fieldErrors[key] = message;
    }
  }

  return {
    success: value.success === true,
    error: typeof value.error === "string" ? value.error : undefined,
    fieldErrors,
  };
}

/**
 * Posts an inquiry to the contact route.
 *
 * Throws with the server's own message when available so the form can show
 * it verbatim; the caller only has to catch.
 */
export async function submitContactInquiry(data: ContactFormData): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const payload = parseContactResponse(await res.json());

  if (!res.ok || !payload.success) {
    throw new ContactSubmissionError(
      payload.error || FALLBACK_ERROR,
      payload.fieldErrors
    );
  }
}
