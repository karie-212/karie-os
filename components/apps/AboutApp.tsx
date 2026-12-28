import Link from "next/link";
import { Avatar } from "@/components/icons/Avatar";
import { ABOUT_ROWS } from "@/config/content";

export function AboutApp() {
  return (
    <div className="thin-scrollbar flex h-full flex-col overflow-y-auto p-6">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/10 dark:ring-white/10">
          <Avatar rounded="rounded-2xl" />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
            Karie
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
            Backend Developer
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        Backend developer focused on building clean APIs, reliable data models,
        and maintainable services. I prefer straightforward architecture over
        unnecessary complexity.
      </p>

      <div className="mt-5 shrink-0">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Overview
        </h2>
        <div className="mt-2 divide-y divide-black/5 overflow-hidden rounded-xl border border-black/5 bg-black/[0.02] text-sm dark:divide-white/5 dark:border-white/5 dark:bg-white/[0.03]">
          {ABOUT_ROWS.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-4 py-2.5"
            >
              <span className="text-neutral-500 dark:text-neutral-400">
                {row.label}
              </span>
              <span className="flex items-center gap-2 text-right font-medium text-neutral-800 dark:text-neutral-100">
                {row.label === "Status" && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                )}
                <span>{row.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-center gap-3 border-t border-black/5 pt-4 text-xs text-neutral-400 dark:border-white/10">
        <Link
          href="/privacy"
          className="transition hover:text-neutral-700 dark:hover:text-neutral-200"
        >
          Privacy Policy
        </Link>
        <span aria-hidden="true">·</span>
        <Link
          href="/terms"
          className="transition hover:text-neutral-700 dark:hover:text-neutral-200"
        >
          Terms of Service
        </Link>
      </div>
    </div>
  );
}
