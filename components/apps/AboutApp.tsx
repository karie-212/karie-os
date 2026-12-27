import Link from "next/link";
import { Avatar } from "@/components/icons/Avatar";
import { ABOUT_FOCUS_AREAS, ABOUT_ROWS } from "@/config/content";

export function AboutApp() {
  return (
    <div className="thin-scrollbar h-full overflow-y-auto p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-24 w-24 overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/10 dark:ring-white/10">
          <Avatar rounded="rounded-3xl" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
            Karie
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Backend Developer
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open to backend architecture &amp; product builds
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        <p>
          I design and build reliable backend systems end-to-end - from data
          models and API contracts to background pipelines and production
          deployments. My goal is software that stays fast under real traffic,
          behaves predictably when dependencies fail, and remains easy for the
          next engineer to read and extend.
        </p>
        <p>
          Rather than over-engineering with unnecessary layers, I prefer clean
          service boundaries, strong typing, measurable performance, and clear
          observability. Whether shipping a new MVP backend from scratch or
          untangling a slow legacy service, I care about fundamentals that hold
          up months after launch.
        </p>
      </div>

      <div className="mt-6 divide-y divide-black/5 overflow-hidden rounded-xl border border-black/5 bg-black/[0.02] text-sm dark:divide-white/5 dark:border-white/5 dark:bg-white/[0.03]">
        {ABOUT_ROWS.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-2.5">
            <span className="text-neutral-500 dark:text-neutral-400">{row.label}</span>
            <span className="text-right font-medium text-neutral-800 dark:text-neutral-100">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          What I Focus On
        </h2>
        <div className="mt-3 space-y-2.5">
          {ABOUT_FOCUS_AREAS.map((area) => (
            <div
              key={area.title}
              className="rounded-xl border border-black/5 bg-black/[0.02] p-3.5 dark:border-white/5 dark:bg-white/[0.03]"
            >
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                {area.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 border-t border-black/5 pt-4 text-xs text-neutral-400 dark:border-white/10">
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
