import type { ChannelItem } from "./contact-channels";
import LiveDot from "./LiveDot";

/**
 * One direct channel (email or WhatsApp) as a real anchor, so it is
 * middle-clickable, new-tabbable and reachable by keyboard. Hover styling
 * is pure CSS via `group`.
 */
export default function ContactChannelCard({ channel }: { channel: ChannelItem }) {
  const Icon = channel.icon;

  return (
    <a
      href={channel.href}
      target={channel.isLive ? "_blank" : undefined}
      rel={channel.isLive ? "noopener noreferrer" : undefined}
      className={`group flex items-center gap-4 glass-card p-4 sm:p-5 rounded-2xl ${channel.hoverBorder} transition-all`}
    >
      <div
        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md transition-colors ${channel.iconBg}`}
      >
        <Icon size={22} />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <h4
            className={`font-semibold text-sm sm:text-base text-text-main transition-colors ${channel.hoverText}`}
          >
            {channel.label}
          </h4>
          {channel.isLive ? <LiveDot /> : null}
        </div>
        <p className="text-xs text-text-muted/80">{channel.sublabel}</p>
      </div>
    </a>
  );
}
