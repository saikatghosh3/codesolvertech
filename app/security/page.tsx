import type { Metadata } from "next";
import SectionNav from "@/src/components/shared/SectionNav";

export const metadata: Metadata = {
  title: "Security & SLA | CodeSolverTech",
  description:
    "Learn about CodeSolverTech's security practices, project support, response expectations, and how service levels are agreed for each engagement.",
};

const securitySections = [
  {
    id: "approach",
    title: "Our security approach",
    paragraphs: [
      "Security is considered throughout our software engineering work, from architecture and implementation to testing and deployment. The exact controls depend on the project, its risks, and the services in scope.",
      "For the CodeSolverTech website, administrative access is protected with authenticated sessions and restricted access. Session cookies are HTTP-only and configured with secure attributes in production; session credentials are rotated and protected against common request-forgery risks.",
    ],
  },
  {
    id: "client-data",
    title: "Client data and access",
    paragraphs: [
      "We use project information, systems access, and materials only as needed for the agreed engagement. Non-public project details and credentials are treated as confidential. We recommend sharing credentials through an approved secure channel rather than email or public contact forms.",
      "Clients should provide only the access needed for the work, maintain ownership of their production accounts, and promptly remove or rotate access when it is no longer required. Data handling roles and any additional security requirements should be documented in the project agreement.",
    ],
  },
  {
    id: "support",
    title: "Support and response",
    paragraphs: [
      "For new inquiries and general messages, our published response target is within two business hours. This is an initial-response target, not a commitment to resolve a technical issue within that period.",
      "Project support is provided according to the applicable agreement. Our standard project offering includes a 30-day post-launch warranty for in-scope bug fixes and performance fine-tuning. Ongoing maintenance and support are available under separately agreed arrangements.",
    ],
  },
  {
    id: "service-levels",
    title: "Service levels and availability",
    paragraphs: [
      "CodeSolverTech does not make a universal uptime, 24/7 monitoring, incident-resolution, or emergency-response commitment through this website. Any availability target, support hours, severity definitions, response times, remedies, or service credits must be expressly agreed in a written SLA for the specific service.",
      "Availability may depend on hosting, networks, APIs, and other third-party services. Unless an agreement states otherwise, interruptions or changes caused by those providers are outside CodeSolverTech’s direct control.",
    ],
  },
  {
    id: "reporting",
    title: "Reporting a security concern",
    paragraphs: [
      "If you believe you have found a security issue involving CodeSolverTech or a project we operate, contact us privately at techcodesolver@gmail.com. Include enough detail for us to understand and reproduce the concern, but do not access, change, or disclose another person’s data.",
      "We will review reports and respond as reasonably practicable. Acknowledgement and remediation times for a specific client service are governed by that service’s written SLA, if one exists.",
    ],
  },
  {
    id: "scope",
    title: "Scope and contact",
    paragraphs: [
      "This page describes our general practices and is not a substitute for project-specific security requirements or a signed service-level agreement. The written agreement for the relevant service takes precedence if it differs from this overview.",
      "For security, support, or SLA questions, email techcodesolver@gmail.com.",
    ],
  },
];

export default function SecurityPage() {
  return (
    <article className="relative min-h-screen overflow-hidden bg-background pb-20 pt-28 transition-colors duration-300 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] bg-size-[32px_32px] opacity-[0.035] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] dark:opacity-[0.03]" />
      <div className="pointer-events-none absolute left-1/2 top-24 -z-0 h-72 w-160 -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl">
            Security &amp; SLA
          </h1>
          <p className="text-sm leading-relaxed text-text-muted sm:text-base">
            How we approach security and support, and what service commitments
            apply to CodeSolverTech engagements.
          </p>
          <p className="font-mono text-xs text-text-muted">
            Last updated: October 6, 2026
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <SectionNav
            ariaLabel="Security and SLA sections"
            sections={securitySections.map(({ id, title }) => ({ id, title }))}
          />

          <div className="space-y-4">
            {securitySections.map(({ id, title, paragraphs }) => (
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
              For security reports or service questions, email{" "}
              <a
                href="mailto:techcodesolver@gmail.com"
                className="font-semibold text-primary hover:underline"
              >
                techcodesolver@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
