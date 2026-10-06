import { TRUST_POINTS } from "./contact-channels";

/* Reassurance list beneath the contact channels. Presentation only. */
export default function ContactTrustPoints() {
  return (
    <div className="space-y-2.5 pt-5 sm:pt-6 border-t border-slate-200 dark:border-white/5 text-xs text-text-muted">
      {TRUST_POINTS.map(({ icon: Icon, text }) => (
        <div key={text} className="flex items-center gap-2">
          <Icon size={15} className="text-primary shrink-0" />
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}
