import ContactBackdrop from "./ContactBackdrop";
import ContactFormPanel from "./ContactFormPanel";
import ContactIntro from "./ContactIntro";
import ContactIntroColumn from "./ContactIntroColumn";

/**
 * Server Component shell.
 *
 * The section, its glows, the container, the grid and the whole left column
 * (headline, channel links, trust points) render here on the server. The
 * left column is handed to its client reveal wrapper as already-rendered
 * output, so only the reveal animation and the form reach the browser.
 */
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="defer-render pt-10 md:pt-14 pb-16 md:pb-20 relative overflow-hidden bg-background transition-colors duration-300"
    >
      <ContactBackdrop />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <ContactIntroColumn>
            <ContactIntro />
          </ContactIntroColumn>

          <ContactFormPanel />
        </div>
      </div>
    </section>
  );
}
