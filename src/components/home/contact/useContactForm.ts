"use client";

import { useCallback, useState } from "react";
import { INITIAL_FORM_DATA, type ContactFieldKey, type ContactFormData } from "./contact-form-data";
import {
  getContactFieldError,
  getContactFieldErrors,
  type ContactFieldErrors,
} from "./contact-schema";
import { buildSuccessMessage, validateContactForm } from "./contact-validation";
import { ContactSubmissionError, submitContactInquiry } from "./contact-submit";

interface SubmitStatus {
  error: string;
  success: string;
  submitting: boolean;
}

const IDLE: SubmitStatus = { error: "", success: "", submitting: false };

/**
 * Owns the inquiry form: field values, the submit lifecycle and the
 * error/success banners.
 *
 * Validation and the request live in pure modules, so this hook is only the
 * state machine. The field setter is a stable `useCallback` and the inputs
 * are uncontrolled-looking controlled `<input>`s keyed off `formData`, which
 * means a keystroke re-renders this form and nothing else on the page — the
 * contact intro and channel list are server-rendered.
 */
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFieldKey, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>(IDLE);

  const setField = useCallback((key: ContactFieldKey, value: string) => {
    const updatedFormData = { ...formData, [key]: value };
    setFormData((previous) => ({ ...previous, [key]: value }));
    setFieldErrors((previous) => {
      const errorKey = key === "phoneCountry" ? "phone" : key;
      if (
        key === "phoneCountry" &&
        !touched.phone &&
        !formData.phone.trim()
      ) {
        return previous;
      }
      if (!touched[errorKey] && !value.trim() && key !== "phoneCountry") {
        return previous;
      }

      const error =
        key === "phone" || key === "phoneCountry"
          ? getContactFieldErrors(updatedFormData).phone
          : getContactFieldError(key, value);
      const next = { ...previous };
      if (error) next[errorKey] = error;
      else delete next[errorKey];
      return next;
    });
    setStatus(IDLE);
  }, [formData, touched]);

  const touchField = useCallback((key: ContactFieldKey) => {
    setTouched((previous) => ({ ...previous, [key]: true }));
    setFieldErrors((previous) => {
      const error =
        key === "phone" || key === "phoneCountry"
          ? getContactFieldErrors(formData).phone
          : getContactFieldError(key, formData[key]);
      const next = { ...previous };
      const errorKey = key === "phoneCountry" ? "phone" : key;
      if (error) next[errorKey] = error;
      else delete next[errorKey];
      return next;
    });
  }, [formData]);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      const validationErrors = validateContactForm(formData);
      if (Object.keys(validationErrors).length > 0) {
        setFieldErrors(validationErrors);
        setTouched({
          fullName: true,
          email: true,
          phone: true,
          phoneCountry: true,
          referenceLink: true,
          message: true,
        });
        setStatus(IDLE);
        const firstInvalidField = Object.keys(validationErrors)[0];
        window.requestAnimationFrame(() => {
          document
            .getElementById(firstInvalidField === "phoneCountry" ? "phone" : firstInvalidField)
            ?.focus();
        });
        return;
      }

      setStatus({ ...IDLE, submitting: true });

      try {
        await submitContactInquiry(formData);
        setStatus({
          error: "",
          success: buildSuccessMessage(formData.fullName),
          submitting: false,
        });
        setFormData(INITIAL_FORM_DATA);
        setFieldErrors({});
        setTouched({});
      } catch (error) {
        if (
          error instanceof ContactSubmissionError &&
          error.fieldErrors &&
          Object.keys(error.fieldErrors).length > 0
        ) {
          setFieldErrors(error.fieldErrors);
          setTouched({
            fullName: true,
            email: true,
            phone: true,
            phoneCountry: true,
            referenceLink: true,
            message: true,
          });
          setStatus(IDLE);
          return;
        }

        setStatus({
          ...IDLE,
          error: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        });
      }
    },
    [formData]
  );

  return { formData, fieldErrors, status, setField, touchField, handleSubmit };
}
