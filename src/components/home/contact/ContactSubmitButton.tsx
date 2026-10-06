"use client";

import { Send } from "lucide-react";
import { BeamSubmit } from "@/src/components/shared/BeamButton";
import { SUBMIT_FACE_CLASS, SUBMIT_FRAME_CLASS } from "./contact-fields";

/**
 * Submit button with the shared rotating border beam. The spinner replaces
 * the label while the request is in flight and the button is disabled so a
 * visitor cannot fire the same inquiry twice.
 */
export default function ContactSubmitButton({ isSubmitting }: { isSubmitting: boolean }) {
  return (
    <BeamSubmit
      tone="cyan"
      group="btn"
      disabled={isSubmitting}
      frameClassName={SUBMIT_FRAME_CLASS}
      faceClassName={SUBMIT_FACE_CLASS}
    >
      {isSubmitting ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Sending to our Email...</span>
        </>
      ) : (
        <>
          <span>Send Project Inquiry</span>
          <Send size={15} />
        </>
      )}
    </BeamSubmit>
  );
}
