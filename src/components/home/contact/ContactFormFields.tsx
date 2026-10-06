"use client";

import type { ChangeEvent } from "react";
import {
  FORM_INPUTS,
  type ContactFieldKey,
  type ContactFormData,
} from "./contact-form-data";
import PhoneNumberField from "./PhoneNumberField";
import type { ContactFieldErrors } from "./contact-schema";
import { INPUT_CLASS, LABEL_CLASS } from "./contact-fields";

interface ContactFormFieldsProps {
  formData: ContactFormData;
  errors: ContactFieldErrors;
  onChange: (key: ContactFieldKey, value: string) => void;
  onBlur: (key: ContactFieldKey) => void;
}

/**
 * The two-column row of short inputs.
 *
 * The field descriptors come from `contact-form-data`, which has no
 * "use client", so adding a field is a data change and never a render change.
 */
export default function ContactFormFields({
  formData,
  errors,
  onChange,
  onBlur,
}: ContactFormFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      {FORM_INPUTS.map((field) => {
        if (field.key === "phone") {
          return (
            <PhoneNumberField
              key={field.key}
              country={formData.phoneCountry}
              maxLength={field.maxLength ?? 30}
              placeholder={field.placeholder}
              value={formData.phone}
              error={errors.phone}
              onChange={onChange}
              onBlur={onBlur}
            />
          );
        }

        return (
          <div key={field.key} className="space-y-1.5">
            <label
              htmlFor={field.key}
              className={`${LABEL_CLASS} flex items-center justify-between`}
            >
              <span>
                {field.label} {field.required ? <span className="text-primary">*</span> : null}
              </span>
              {!field.required ? (
                <span className="text-[10px] text-text-muted/60 lowercase">(optional)</span>
              ) : null}
            </label>

            <input
              id={field.key}
              name={field.key}
              type={field.type}
              placeholder={field.placeholder}
              maxLength={field.maxLength}
              autoComplete={field.key === "fullName" ? "name" : "email"}
              value={formData[field.key]}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                onChange(field.key, event.target.value)
              }
              onBlur={() => onBlur(field.key)}
              aria-invalid={Boolean(errors[field.key])}
              aria-describedby={errors[field.key] ? `${field.key}-error` : undefined}
              className={`${INPUT_CLASS} ${
                errors[field.key]
                  ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
                  : ""
              }`}
            />
            {errors[field.key] ? (
              <p
                id={`${field.key}-error`}
                className="text-xs leading-relaxed text-red-600 dark:text-red-400"
                role="alert"
              >
                {errors[field.key]}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
