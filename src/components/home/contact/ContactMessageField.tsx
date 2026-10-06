"use client";

import type { ChangeEvent } from "react";
import { MESSAGE_FIELD } from "./contact-form-data";
import { LABEL_CLASS, TEXTAREA_CLASS } from "./contact-fields";

/**
 * The long "Project Details & Goals" textarea. Separate from the short
 * inputs because it is full width, resizable and always required.
 */
export default function ContactMessageField({
  value,
  error,
  onChange,
  onBlur,
}: {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={MESSAGE_FIELD.key} className={LABEL_CLASS}>
        {MESSAGE_FIELD.label} <span className="text-primary">*</span>
      </label>

      <textarea
        id={MESSAGE_FIELD.key}
        name={MESSAGE_FIELD.key}
        rows={MESSAGE_FIELD.rows}
        maxLength={MESSAGE_FIELD.maxLength}
        placeholder={MESSAGE_FIELD.placeholder}
        value={value}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${MESSAGE_FIELD.key}-error` : undefined}
        className={`${TEXTAREA_CLASS} ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
            : ""
        }`}
      />
      {error ? (
        <p
          id={`${MESSAGE_FIELD.key}-error`}
          className="text-xs leading-relaxed text-red-600 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
