"use client";

import ContactFormFields from "./ContactFormFields";
import ContactMessageField from "./ContactMessageField";
import ContactSubmitButton from "./ContactSubmitButton";
import FormAlerts from "./FormAlerts";
import { MESSAGE_FIELD } from "./contact-form-data";
import { useContactForm } from "./useContactForm";

/**
 * Client island that actually holds the inquiry form.
 *
 * It is the only stateful part of the contact section: the heading, the
 * channel list and the trust points are rendered by the server shell. The
 * form still server-renders its markup (state starts at the initial values),
 * so the first paint is complete HTML and the browser only has to attach
 * handlers.
 */
export default function ContactForm() {
  const { formData, fieldErrors, status, setField, touchField, handleSubmit } =
    useContactForm();

  return (
    <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit} noValidate>
      <ContactFormFields
        formData={formData}
        errors={fieldErrors}
        onChange={setField}
        onBlur={touchField}
      />

      <ContactMessageField
        value={formData[MESSAGE_FIELD.key]}
        error={fieldErrors[MESSAGE_FIELD.key]}
        onChange={(value) => setField(MESSAGE_FIELD.key, value)}
        onBlur={() => touchField(MESSAGE_FIELD.key)}
      />

      <FormAlerts error={status.error} success={status.success} />

      <ContactSubmitButton isSubmitting={status.submitting} />

      <div className="flex items-center justify-between text-[11px] text-text-muted/70 px-1 pt-1">
        <span className="text-text-muted/50">Average reply: &lt; 2h</span>
      </div>
    </form>
  );
}
