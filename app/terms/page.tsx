import type { Metadata } from "next";
import SectionNav from "@/src/components/shared/SectionNav";

export const metadata: Metadata = {
  title: "Terms of Service | CodeSolverTech",
  description:
    "Terms for using the CodeSolverTech website and working with our digital product and software engineering services.",
};

const termsSections = [
  {
    id: "scope",
    title: "Scope and acceptance",
    paragraphs: [
      "These terms apply to your use of the CodeSolverTech website and describe the general basis on which we discuss and provide software engineering services. By using the website, you agree to use it lawfully and not interfere with its operation.",
      "A project begins only when both parties agree to its scope and commercial terms in a written proposal, statement of work, or other project agreement. That agreement governs the project and takes priority over these general terms if they conflict.",
    ],
  },
  {
    id: "services",
    title: "Services and project changes",
    paragraphs: [
      "CodeSolverTech provides digital product strategy, design, web application and SaaS engineering, e-commerce development, API integrations, testing, deployment, and related support.",
      "Deliverables, milestones, client reviews, timelines, included revisions, and acceptance criteria are defined for each engagement. New requirements or changes to agreed scope may affect price and delivery dates and must be agreed before work proceeds.",
    ],
  },
  {
    id: "client-responsibilities",
    title: "Client responsibilities",
    paragraphs: [
      "Clients are responsible for providing accurate project information, timely feedback, and the content, approvals, and access reasonably needed for the work. Delays in these dependencies may affect milestones and delivery dates.",
      "Clients must have the rights and permissions needed for materials, data, and third-party services they provide. Please do not send credentials or sensitive personal data through the public inquiry form.",
    ],
  },
  {
    id: "fees",
    title: "Fees and payment",
    paragraphs: [
      "Fees, payment dates, taxes, and any expenses are stated in the project agreement. Our published milestone schedule is a typical example, not a fixed payment obligation for every engagement; the agreed proposal controls.",
      "Work may be paused for overdue undisputed payments after reasonable notice. Any payment or cancellation consequences will follow the project agreement and applicable law.",
    ],
  },
  {
    id: "ownership",
    title: "Intellectual property",
    paragraphs: [
      "After final payment, ownership of project-specific deliverables and source code transfers to the client as described in our published project approach and the applicable agreement.",
      "CodeSolverTech retains ownership of its pre-existing tools, reusable know-how, and materials not created exclusively for the client. Open-source components, stock assets, and other third-party materials remain subject to their own licenses and terms.",
    ],
  },
  {
    id: "warranty-support",
    title: "Warranty and ongoing support",
    paragraphs: [
      "Our standard project offering includes a 30-day post-launch warranty for bug fixes and performance fine-tuning, consistent with the project scope. It does not cover new features, changes made by others, or issues caused by third-party services or infrastructure outside our control.",
      "Ongoing maintenance, support, response commitments, and service levels must be agreed separately in a written plan or project agreement.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use and third-party services",
    paragraphs: [
      "You may not use the website to break the law, attempt unauthorized access, disrupt services, or infringe another person’s rights. We may suspend access where reasonably necessary to protect the website or its users.",
      "Our work may integrate third-party hosting, APIs, libraries, or platforms. Their availability, terms, and policies are controlled by their providers; unless agreed otherwise, CodeSolverTech is not responsible for their independent operation.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimers and liability",
    paragraphs: [
      "We take care in delivering our services, but the website is provided for general information and may change over time. No website or software can be guaranteed to be uninterrupted, error-free, or immune from all security risks.",
      "Any warranties, remedies, or limits of liability for a project are governed by its written agreement. Nothing in these terms limits liability where doing so is prohibited by applicable law.",
    ],
  },
  {
    id: "general",
    title: "Privacy, changes, and contact",
    paragraphs: [
      "Our handling of personal information is described in the Privacy Policy. We may update these website terms from time to time; the updated version will be posted here. Changes to an active project agreement require the parties’ agreement.",
      "Questions about these terms or our services can be sent to techcodesolver@gmail.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <article className="relative min-h-screen overflow-hidden bg-background pb-20 pt-28 transition-colors duration-300 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] bg-size-[32px_32px] opacity-[0.035] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] dark:opacity-[0.03]" />
      <div className="pointer-events-none absolute left-1/2 top-24 -z-0 h-72 w-160 -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-sm leading-relaxed text-text-muted sm:text-base">
            General terms for using our website and working with CodeSolverTech.
            Each engagement is governed by its agreed project scope.
          </p>
          <p className="font-mono text-xs text-text-muted">
            Last updated: October 6, 2026
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <SectionNav
            ariaLabel="Terms of service sections"
            sections={termsSections.map(({ id, title }) => ({ id, title }))}
          />

          <div className="space-y-4">
            {termsSections.map(({ id, title, paragraphs }) => (
              <section
                key={id}
                id={id}
                className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white/75 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <h2 className="mb-3 text-lg font-bold text-text-main">{title}</h2>
                <div className="space-y-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
            <p className="text-sm leading-relaxed text-text-muted">
              Contact us at{" "}
              <a
                href="mailto:techcodesolver@gmail.com"
                className="font-semibold text-primary hover:underline"
              >
                techcodesolver@gmail.com
              </a>{" "}
              with questions about these terms.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
