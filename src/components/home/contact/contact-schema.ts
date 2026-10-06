import { z, type ZodIssue } from "zod";
import { parsePhoneNumberWithError } from "libphonenumber-js";
import {
  DEFAULT_PHONE_COUNTRY,
  isPhoneCountryCode,
} from "./phone-countries";

// Error Messages Configuration
const contactFieldErrors = {
  fullName: {
    required: "Please enter your full name.",
    maximum: "Name must not exceed 100 characters.",
  },
  email: {
    required: "Please enter your email address.",
    invalid: "Please enter a valid email address (e.g., name@example.com).",
  },
  phone: {
    invalid:
      "Please enter a valid phone number (e.g., +880 1712-345678 or +1 202-555-0143).",
  },
  phoneCountry: {
    invalid: "Please choose a valid country calling code.",
  },
  referenceLink: {
    invalid:
      "Please enter a valid https:// URL. For Figma, use a link starting with figma.com/design/..., /file/..., or /proto/...",
  },
  message: {
    required: "Please enter details about your project.",
    maximum: "Message must not exceed 4,000 characters.",
  },
};

/**
 * Industry Standard Phone Validation using libphonenumber-js
 * Validates either an international number or a national number for the
 * selected country. The selector region is ignored for values starting with +.
 */
function isValidPhoneNumber(value: string, country: string): boolean {
  if (!value) return true;
  if (!isPhoneCountryCode(country)) return false;

  try {
    const phoneNumber = parsePhoneNumberWithError(value, country);
    return phoneNumber.isValid();
  } catch {
    return false;
  }
}

export function formatContactPhoneNumber(phone: string, country: string): string {
  if (!phone) return "";
  if (!isPhoneCountryCode(country)) {
    throw new Error("Validated contact phone country is invalid.");
  }

  return parsePhoneNumberWithError(phone, country).formatInternational();
}

/**
 * Robust Reference/Figma Link Validation
 * Ensures valid https protocol, security against credentials smuggling, and valid Figma routes.
 */
function isValidReferenceLink(value?: string): boolean {
  if (!value) return true; // Optional field

  try {
    const url = new URL(value);

    // Protocol & Basic Security check
    if (url.protocol !== "https:" || url.username || url.password) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    // Figma URL verification
    if (hostname.includes("figma")) {
      const isFigmaHost = hostname === "figma.com" || hostname.endsWith(".figma.com");
      if (!isFigmaHost) return false;

      // Matches Figma routes: /design/, /file/, /proto/, /board/, /deck/, /slides/, /community/file/
      const figmaPathRegex =
        /^\/(?:design|file|proto|board|deck|slides|community\/file)\/[A-Za-z0-9_-]{10,}/;
      return figmaPathRegex.test(url.pathname);
    }

    // Standard URL domain check
    return hostname.includes(".");
  } catch {
    return false;
  }
}

// Zod Schema Definition
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, contactFieldErrors.fullName.required)
    .max(100, contactFieldErrors.fullName.maximum),

  email: z
    .string()
    .trim()
    .min(1, contactFieldErrors.email.required)
    .email(contactFieldErrors.email.invalid)
    .max(254, contactFieldErrors.email.invalid),

  phoneCountry: z
    .string()
    .refine(isPhoneCountryCode, { error: contactFieldErrors.phoneCountry.invalid })
    .default(DEFAULT_PHONE_COUNTRY),

  phone: z.string().trim().max(30, contactFieldErrors.phone.invalid),

  referenceLink: z
    .string()
    .trim()
    .max(300, contactFieldErrors.referenceLink.invalid)
    .refine(isValidReferenceLink, { message: contactFieldErrors.referenceLink.invalid }),

  message: z
    .string()
    .trim()
    .min(1, contactFieldErrors.message.required)
    .max(4000, contactFieldErrors.message.maximum),
}).superRefine((data, context) => {
  if (!isValidPhoneNumber(data.phone, data.phoneCountry)) {
    context.addIssue({
      code: "custom",
      path: ["phone"],
      message: contactFieldErrors.phone.invalid,
    });
  }
});

// TypeScript Types
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ContactFieldKey = keyof ContactFormData;
export type ContactFieldErrors = Partial<Record<ContactFieldKey, string>>;

// Helper Functions
export function getContactFieldErrorsFromIssues(
  issues: readonly ZodIssue[]
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string" && field in contactFormSchema.shape) {
      const key = (field === "phoneCountry" ? "phone" : field) as ContactFieldKey;
      errors[key] ??= issue.message;
    }
  }

  return errors;
}

export function getContactFieldErrors(value: unknown): ContactFieldErrors {
  const result = contactFormSchema.safeParse(value);
  if (result.success) return {};
  return getContactFieldErrorsFromIssues(result.error.issues);
}

export function getContactFieldError(
  key: ContactFieldKey,
  value: string
): string | undefined {
  if (key === "phone" || key === "phoneCountry") return undefined;
  const fieldResult = contactFormSchema.shape[key].safeParse(value);
  return fieldResult.success ? undefined : fieldResult.error.issues[0]?.message;
}