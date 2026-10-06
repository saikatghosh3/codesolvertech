/* ------------------------------------------------------------------ */
/* Pure form shape and field descriptors. No "use client": this module   */
/* runs in either graph, so the server shell and the client form read    */
/* the same field list and can never drift.                            */
/* ------------------------------------------------------------------ */

import type { ContactFormData, ContactFieldKey } from "./contact-schema";
import { DEFAULT_PHONE_COUNTRY } from "./phone-countries";

export type { ContactFormData, ContactFieldKey } from "./contact-schema";

export const INITIAL_FORM_DATA: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  phoneCountry: DEFAULT_PHONE_COUNTRY,
  referenceLink: "",
  message: "",
};

export interface ContactField {
  key: ContactFieldKey;
  label: string;
  type: string;
  placeholder: string;
  maxLength?: number;
  required?: boolean;
}

/** The four short inputs rendered in the two-column row. */
export const FORM_INPUTS: ContactField[] = [
  {
    key: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Alex Morgan",
    maxLength: 100,
    required: true,
  },
  {
    key: "email",
    label: "Work Email",
    type: "email",
    placeholder: "alex@company.com",
    maxLength: 254,
    required: true,
  },
  {
    key: "phone",
    label: "Phone / WhatsApp",
    type: "tel",
    placeholder: "Your phone number",
    maxLength: 30,
  },
  {
    key: "referenceLink",
    label: "Figma or Reference Website",
    type: "url",
    placeholder: "https://www.figma.com/design/... or https://example.com",
    maxLength: 300,
  },
];

export interface MessageField {
  key: ContactFieldKey;
  label: string;
  placeholder: string;
  rows: number;
  maxLength: number;
}

/** The long textarea, declared separately because its shape differs. */
export const MESSAGE_FIELD: MessageField = {
  key: "message",
  label: "Project Details & Goals",
  placeholder:
    "Briefly describe your objectives, target deliverables, or key features you want us to build...",
  rows: 4,
  maxLength: 4000,
};
