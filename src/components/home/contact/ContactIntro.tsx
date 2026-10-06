import { CONTACT_CHANNELS } from "./contact-channels";
import ContactChannelCard from "./ContactChannelCard";
import ContactTrustPoints from "./ContactTrustPoints";

/**
 * Left column copy for the contact section.
 *
 * Server Component: heading, lede, the channel list and the trust points are
 * static links and text, so they render on the server and never hydrate. The
 * scroll-reveal around them lives in a thin client wrapper.
 */
export default function ContactIntro() {
  return (
    <>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-main mb-4 sm:mb-5 tracking-tight leading-[1.15]">
        Let&apos;s Build Something <br className="hidden sm:block" />
        <span className="text-primary">
          Extraordinary
        </span>
      </h2>

      <p className="text-sm sm:text-base text-text-muted/90 mb-6 sm:mb-8 leading-relaxed">
        Have an upcoming product to launch, a legacy platform to modernize, or an ambitious
        technical vision? Partner directly with our senior engineering team.
      </p>

      <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
        {CONTACT_CHANNELS.map((channel) => (
          <ContactChannelCard key={channel.label} channel={channel} />
        ))}
      </div>

      <ContactTrustPoints />
    </>
  );
}
