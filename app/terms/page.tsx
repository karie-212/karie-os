import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service - KARIE",
};

const SECTIONS = [
  {
    title: "1. Acceptance & Purpose",
    paragraphs: [
      "By accessing or browsing this portfolio website, you agree to these Terms of Service. This site is provided on an as-is basis for informational and portfolio showcase purposes.",
      "Content across the interactive desktop, including sample project previews, technical descriptions, and indicative pricing ranges, may be updated, refined, or removed periodically without prior notice.",
    ],
  },
  {
    title: "2. Portfolio Showcase & Illustrative Examples",
    paragraphs: [
      "Architecture summaries, workspace previews inside simulated developer apps (such as Terminal, VS Code, Zed, and Orca ADE), and project cards are presented to illustrate engineering capabilities and workflow style.",
      "Benchmarks and starting price estimates listed under Process & Pricing are general references only and do not constitute a binding quote, SLA, or guarantee of availability.",
    ],
  },
  {
    title: "3. Client Engagements & Separate Agreements",
    paragraphs: [
      "Any backend development, architecture review, consulting, or ongoing engineering work agreed upon after contacting me is governed exclusively by a separate written agreement or statement of work.",
      "That separate agreement defines exact deliverables, milestones, payment schedules, confidentiality obligations, and intellectual property ownership for the specific project.",
    ],
  },
  {
    title: "4. Intellectual Property & Third-Party Marks",
    paragraphs: [
      "Unless explicitly stated otherwise or licensed under an open-source license in a public repository, the source code, original copy, and interface layout of this portfolio remain the property of Karie.",
      "Third-party application names and icons displayed inside the simulated desktop environment (such as macOS system motifs, VS Code, Zed, Orca ADE, GitHub, Spotify, TikTok, Telegram, and Instagram) belong to their respective owners and are used purely for visual context and linking.",
    ],
  },
  {
    title: "5. External Links & Limitation of Liability",
    paragraphs: [
      "This site includes links to third-party platforms and repositories. I am not responsible for the uptime, accuracy, or content of external websites.",
      "To the maximum extent permitted by applicable law, Karie is not liable for any indirect, incidental, or consequential damages arising from your use of, or inability to access, this informational portfolio.",
    ],
  },
  {
    title: "6. Changes to These Terms",
    paragraphs: [
      "These terms may be revised occasionally to reflect updates to the site or services offered. The updated date at the top of this page indicates the most recent revision.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-6 py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-500 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to desktop
      </Link>

      <div className="mt-8 border-b border-black/10 pb-6 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Usage Guidelines
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          Last updated: December 2026 - Applies to Karie Portfolio
        </p>
      </div>

      <div className="mt-8 space-y-8">
        {SECTIONS.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between border-t border-black/10 pt-6 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400">
        <span>Karie - Backend Developer</span>
        <Link href="/privacy" className="font-medium text-blue-500 hover:text-blue-600">
          Read Privacy Policy
        </Link>
      </div>
    </div>
  );
}
