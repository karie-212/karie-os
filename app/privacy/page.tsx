import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy - KARIE",
};

const SECTIONS = [
  {
    title: "1. Overview",
    paragraphs: [
      "This website is the personal developer portfolio of Karie. It is published as a static web application designed strictly to showcase engineering work, background information, and contact channels.",
      "I respect your privacy by default: this site does not require account registration, does not run advertising networks, does not set tracking cookies, and does not embed third-party behavioral analytics scripts.",
    ],
  },
  {
    title: "2. Local Browser Storage",
    paragraphs: [
      "To preserve desktop interactivity, the site uses your browser's localStorage under the key karie:icon-positions solely to remember where you dragged desktop icons on your screen.",
      "This preference stays entirely inside your own browser, is never transmitted to any server, and can be cleared at any time through your browser's site data settings.",
    ],
  },
  {
    title: "3. Information You Share Voluntarily",
    paragraphs: [
      "When you choose to reach out via Email, TikTok, or Instagram, any details you provide - such as your name, contact handle, project requirements, or technical attachments - are used strictly to communicate with you, scope potential collaboration, and deliver agreed engineering work.",
      "I never sell, rent, or distribute your contact information or project briefs to third parties. Information may only be shared when explicitly requested by you or required by applicable law.",
    ],
  },
  {
    title: "4. External Links & Hosting Infrastructure",
    paragraphs: [
      "This portfolio links to external platforms including GitHub, TikTok, and Instagram. Clicking those links takes you outside this site, where each platform's own privacy policy and data practices apply.",
      "Like any static website on the internet, the underlying hosting provider or CDN may process basic technical request metadata (such as IP address, timestamp, and requested path) transiently to serve files securely and mitigate abuse.",
    ],
  },
  {
    title: "5. Retention, Deletion & Contact",
    paragraphs: [
      "Direct correspondence is kept only for as long as needed to support ongoing discussions, active project work, or standard record-keeping.",
      "If you would like any previous messages or shared project materials deleted, or if you have questions about how your information is handled, please reach out directly through the Contact window on the desktop.",
    ],
  },
];

export default function PrivacyPage() {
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
          Legal &amp; Data Practices
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          Privacy Policy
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
        <Link href="/terms" className="font-medium text-blue-500 hover:text-blue-600">
          Read Terms of Service
        </Link>
      </div>
    </div>
  );
}
