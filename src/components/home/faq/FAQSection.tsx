import FaqAccordionColumn from "./FaqAccordionColumn";
import FaqIntro from "./FaqIntro";
import FaqIntroColumn from "./FaqIntroColumn";

/**
 * Server Component shell. The section, its three background layers and the
 * twelve-column grid render on the server; `FaqIntro` is rendered here and
 * handed to the client wrapper as output, so the copy never ships as code.
 */
export default function FAQSection() {
  return (
    <section
      id="faq"
      className="defer-render pt-10 sm:pt-14 pb-16 sm:pb-20 bg-background relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute -top-32 left-[10%] w-[32rem] h-[32rem] bg-cyan-500/10 rounded-full blur-[180px] -z-10 pointer-events-none" />
      <div className="absolute -bottom-36 right-[5%] w-[38rem] h-[38rem] bg-blue-600/10 rounded-full blur-[200px] -z-10 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] pointer-events-none bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <FaqIntroColumn>
            <FaqIntro />
          </FaqIntroColumn>

          <FaqAccordionColumn />
        </div>
      </div>
    </section>
  );
}
