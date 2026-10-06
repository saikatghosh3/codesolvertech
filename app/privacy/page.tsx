import type { Metadata } from "next";
import SectionNav from "@/src/components/shared/SectionNav";

export const metadata: Metadata = {
  title: "Privacy Policy | CodeSolverTech",
  description:
    "How CodeSolverTech delivers digital product and software engineering services while respecting the privacy and confidentiality of clients and website visitors.",
};

const policySections = [
  {
    id: "company",
    title: "Who we are and what we do",
    paragraphs: [
      "CodeSolverTech is a digital product and software engineering company. We plan, design, build, integrate, test, and support web applications, SaaS platforms, e-commerce experiences, and APIs.",
      "We work with clients to understand their goals, agree on a project scope, and deliver software in collaboration with them. Information shared for an inquiry or engagement is used to assess, communicate about, and deliver that work.",
    ],
  },
  {
    id: "information",
    title: "Information we handle",
    paragraphs: [
      "If you contact us, we handle the name, email address, and project message you submit. Phone number and reference links are optional. Our contact form also processes an IP address for temporary rate-limiting and abuse prevention.",
      "For authorized dashboard accounts, we handle account and session information needed to sign in and protect the service. The public site may save your selected light or dark theme in your browser.",
    ],
  },
  {
    id: "use-and-sharing",
    title: "How we use and share information",
    paragraphs: [
      "We use information to respond to inquiries, communicate with clients, provide agreed services, maintain the website, and protect our systems. Contact-form messages are sent through our email delivery provider, Resend. We do not sell personal information.",
      "We limit access to information to people and service providers who need it to respond to you, deliver a project, or operate and secure our services. We may disclose information when required by law.",
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality, security, and retention",
    paragraphs: [
      "We treat non-public project details, materials, and credentials shared with us as confidential and use them only for the relevant inquiry or engagement. We do not publish client materials or identify client work without permission, except where needed to provide the service or required by law.",
      "We use reasonable safeguards, including access controls and HTTP-only session cookies for authorized accounts. We keep information only as long as needed to handle an inquiry, provide services, protect the website, or meet legal and business obligations. Contact-form rate-limit data is temporary.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices and this policy",
    paragraphs: [
      "You choose what to include in a message to us. You can ask us to access, correct, or delete your personal information, subject to legal or operational requirements. The public site does not use its theme preference for advertising; dashboard cookies are used for sign-in and security.",
      "We may update this policy when our services or practices change. The latest version and update date will be published here.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="relative min-h-screen overflow-hidden bg-background pb-20 pt-28 transition-colors duration-300 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] bg-size-[32px_32px] opacity-[0.035] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] dark:opacity-[0.03]" />
      <div className="pointer-events-none absolute left-1/2 top-24 z-0 h-72 w-160 -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-text-muted sm:text-base">
            A clear overview of how CodeSolverTech works with client and
            visitor information.
          </p>
          <p className="font-mono text-xs text-text-muted">
            Last updated: October 6, 2026
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <SectionNav
            ariaLabel="Privacy policy sections"
            sections={policySections.map(({ id, title }) => ({ id, title }))}
          />

          <div className="space-y-4">
            {policySections.map(({ id, title, paragraphs }) => (
              <section
                key={id}
                id={id}
                className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white/75 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-white/10 dark:bg-white/3"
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
              For a privacy question or request, email{" "}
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
