"use client";

import { ArrowUpRight, Check, Clock, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  ContactIcon,
  GitHubImageIcon,
  InstagramImageIcon,
  TikTokImageIcon,
} from "@/components/icons/AppIcons";
import { Avatar } from "@/components/icons/Avatar";
import {
  CONTACT_BRIEF_HINTS,
  CONTACT_LINKS,
  EMAIL_URL,
  SOCIAL,
} from "@/config/content";
import { useToast } from "@/providers/toast-provider";
import type { ContactLink } from "@/types/content";

const ICONS: Record<ContactLink["id"], ComponentType> = {
  email: ContactIcon,
  github: GitHubImageIcon,
  tiktok: TikTokImageIcon,
  instagram: InstagramImageIcon,
};

export function ContactApp() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    } catch {
      showToast(SOCIAL.email);
    }
  };

  return (
    <div className="thin-scrollbar h-full overflow-y-auto px-6 py-5">
      <div className="flex items-center gap-3.5">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/10 dark:ring-white/10">
          <Avatar rounded="rounded-2xl" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-semibold leading-tight text-neutral-900 dark:text-neutral-50">
            Karie
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            Backend Developer
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>UTC+7 · Usually replies within 24h</span>
          </p>
        </div>
      </div>

      <p className="mt-3.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        Launching a new API, fixing bottlenecks, or planning backend
        architecture? Send a short overview and I will reply with next steps.
      </p>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <a
          href={EMAIL_URL}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email me</span>
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-black/10 bg-black/[0.02] px-4 py-2.5 text-xs font-semibold text-neutral-800 transition hover:bg-black/[0.05] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-100 dark:hover:bg-white/[0.08]"
        >
          {copied ? (
            <>
              <Check
                className="h-3.5 w-3.5 text-emerald-500"
                aria-hidden="true"
              />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Channels
        </h2>
        <div className="mt-1.5 divide-y divide-black/5 overflow-hidden rounded-xl border border-black/5 bg-black/[0.02] dark:divide-white/5 dark:border-white/5 dark:bg-white/[0.03]">
          {CONTACT_LINKS.map((link) => {
            const Icon = ICONS[link.id];
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "email" ? undefined : "_blank"}
                rel={link.id === "email" ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between gap-3 px-3.5 py-2 transition hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500 dark:hover:bg-white/[0.04]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="h-8 w-8 shrink-0 drop-shadow-sm">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      {link.label}
                    </span>
                    <span className="block truncate text-xs text-neutral-500 dark:text-neutral-400">
                      {link.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-neutral-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-500 dark:text-neutral-600 dark:group-hover:text-neutral-400"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Helpful details to include
        </h2>
        <ul className="mt-1.5 space-y-1 rounded-xl border border-black/5 bg-black/[0.02] px-3.5 py-2.5 text-xs leading-relaxed text-neutral-600 dark:border-white/5 dark:bg-white/[0.03] dark:text-neutral-300">
          {CONTACT_BRIEF_HINTS.map((hint) => (
            <li key={hint} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
                aria-hidden="true"
              />
              <span>{hint}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
