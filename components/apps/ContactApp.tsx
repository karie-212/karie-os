"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Clock, Mail, Music2 } from "lucide-react";
import { Avatar } from "@/components/icons/Avatar";
import { CONTACT_BRIEF_HINTS, CONTACT_LINKS } from "@/config/content";
import type { ContactLink } from "@/types/content";

const ICONS: Record<ContactLink["id"], typeof Music2> = {
  tiktok: Music2,
  instagram: Camera,
  email: Mail,
};

const RING_SIZES = [260, 200, 140];

export function ContactApp() {
  return (
    <div className="thin-scrollbar flex h-full flex-col overflow-y-auto md:flex-row md:overflow-hidden">
      <div className="thin-scrollbar flex flex-1 flex-col justify-center p-6 md:overflow-y-auto md:p-8">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-600 dark:text-blue-400">
          <Clock className="h-3 w-3" />
          Usually replies within 24 hours (UTC+7)
        </div>

        <h1 className="mt-3 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
          Let&apos;s discuss your backend project.
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          Whether you are launching a new API, untangling performance
          bottlenecks, or planning a production architecture, send a short
          overview and I will reply with concrete next steps.
        </p>

        <div className="mt-4 rounded-xl border border-black/5 bg-black/[0.02] p-3.5 dark:border-white/5 dark:bg-white/[0.03]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            Helpful details to include
          </p>
          <ul className="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-300">
            {CONTACT_BRIEF_HINTS.map((hint) => (
              <li key={hint}>- {hint}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-col gap-1">
          {CONTACT_LINKS.map((link) => {
            const Icon = ICONS[link.id];
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "email" ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      {link.label}
                    </span>
                    <span className="block text-[12px] text-neutral-500 dark:text-neutral-400">
                      {link.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-500 dark:text-neutral-600" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 p-8 dark:from-neutral-900 dark:to-blue-950/30">
        <div className="relative flex h-[260px] w-[260px] items-center justify-center rounded-full">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(59,130,246,0) 0deg, rgba(59,130,246,0.4) 45deg, rgba(59,130,246,0) 110deg, rgba(59,130,246,0) 360deg)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          </div>
          {RING_SIZES.map((size) => (
            <div
              key={size}
              style={{ width: size, height: size }}
              className="absolute rounded-full border border-blue-400/30 dark:border-blue-400/20"
            />
          ))}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 h-20 w-20 overflow-hidden rounded-full bg-white p-1 shadow-lg ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
          >
            <Avatar rounded="rounded-full" />
          </motion.div>
        </div>
        <p className="mt-4 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Karie - Ready for async messages or a quick call
        </p>
      </div>
    </div>
  );
}
