export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_SLA_POINTS = [
  { text: "Avg. response < 2h", dotColor: "bg-emerald-500 animate-pulse" },
  { text: "Support on all plans", dotColor: "bg-cyan-500" },
];

export const faqs: FAQ[] = [
  {
    id: "f1",
    question: "What technologies do you work with?",
    answer:
      "We specialize in modern, production-grade web technologies: Next.js 16 (App Router), React 19, TypeScript, Node.js / Express, PostgreSQL, MongoDB, Docker, and Tailwind CSS 4. This stack guarantees 100% type-safety, sub-second page loads, and enterprise-grade scalability from day one.",
  },
  {
    id: "f2",
    question: "How long does a typical project take?",
    answer:
      "A standard landing page or brand site is typically delivered in 1 to 2 weeks. Custom full-stack web applications, SaaS MVPs, or e-commerce portals average 3 to 6 weeks. We work in disciplined 2-week agile sprints with live staging links so you can track progress every step of the way.",
  },
  {
    id: "f3",
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Yes, absolutely. Every project includes a 30-day post-launch warranty covering performance fine-tuning and bug fixes. For ongoing requirements, we offer flexible monthly engineering retainers covering continuous feature development, security patches, and cloud scaling.",
  },
  {
    id: "f4",
    question: "What is your development process?",
    answer:
      "We follow an end-to-end 4-phase methodology: (1) Technical Architecture & System Specification, (2) Bespoke UI/UX Design & Kinetic Motion Prototyping, (3) Full-Stack Engineering with strict linting, and (4) Staging Audits, Lighthouse 100 Optimization, and Zero-Downtime Deployment.",
  },
  {
    id: "f5",
    question: "How do you manage and deliver projects?",
    answer:
      "We maintain 100% transparency through private GitHub repositories, Linear sprint boards, and direct Slack/WhatsApp communication channels. You receive weekly live video demos and continuous staging deployment previews.",
  },
  {
    id: "f6",
    question: "Can you work with our existing team?",
    answer:
      "Yes. We frequently integrate with internal client engineering squads, designers, and product leaders to accelerate sprint delivery, modernize legacy codebases, or architect new microservices without disrupting day-to-day operations.",
  },
  {
    id: "f7",
    question: "What is your payment procedure?",
    answer:
      "We operate on clear, milestone-driven billing: typically 40% upon project kickoff, 30% at mid-project prototype approval, and 30% upon final sign-off and production release. You retain 100% intellectual property ownership and full source code rights upon final payment.",
  },
];
