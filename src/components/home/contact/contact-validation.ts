import {
  getContactFieldErrors,
  type ContactFieldErrors,
  type ContactFormData,
} from "./contact-schema";

/** Returns all field errors from the shared Zod schema. */
export function validateContactForm(data: ContactFormData): ContactFieldErrors {
  return getContactFieldErrors(data);
}

/** Confirmation copy, personalised with the name the visitor typed. */
export function buildSuccessMessage(fullName: string): string {
  return `Thank you, ${fullName.trim()}! Your inquiry has been delivered directly to our email. We will review your project and reply within 2 hours.`;
}
