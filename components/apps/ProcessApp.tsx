"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileCheck2,
} from "lucide-react";
import { useState } from "react";
import {
  PRICING,
  PROCESS_DELIVERABLES,
  PROCESS_STEPS,
} from "@/config/content";
import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";

type TabId = "workflow" | "pricing";

export function ProcessApp() {
  const [tab, setTab] = useState<TabId>("workflow");
  const [activeIndex, setActiveIndex] = useState(0);
  const { openWindow } = useWindowManager();
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-col gap-3 border-b border-black/5 px-6 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
        <div>
          <h1 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
            How a backend project runs
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            Clear contracts, testable milestones, and maintainable handovers.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Process and pricing views"
          className="inline-flex w-fit shrink-0 rounded-lg bg-black/[0.06] p-0.5 dark:bg-white/[0.08]"
        >
          {(
            [
              { id: "workflow", label: "Workflow" },
              { id: "pricing", label: "Pricing" },
            ] as const
          ).map((item) => {
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item.id)}
                className={cn(
                  "rounded-md px-3.5 py-1 text-xs font-medium transition",
                  selected
                    ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white"
                    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-6">
        {tab === "workflow" ? (
          <div role="tabpanel" className="space-y-5">
            <div className="relative grid grid-cols-5 gap-2">
              <div className="pointer-events-none absolute left-[10%] right-[10%] top-4 h-px bg-black/10 dark:bg-white/10" />
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const isPassed = index < activeIndex;
                return (
                  <button
                    key={step.number}
                    onClick={() => setActiveIndex(index)}
                    className="group relative flex flex-col items-center gap-1.5 text-center outline-none"
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition",
                        isActive
                          ? "bg-blue-500 text-white shadow-md shadow-blue-500/30 ring-4 ring-blue-500/15"
                          : isPassed
                            ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                            : "border border-black/10 bg-white text-neutral-500 group-hover:border-blue-400 group-hover:text-neutral-800 dark:border-white/15 dark:bg-neutral-800 dark:text-neutral-400 dark:group-hover:text-white"
                      )}
                    >
                      {step.number}
                    </span>
                    <span
                      className={cn(
                        "hidden text-[11px] font-medium leading-tight sm:block",
                        isActive
                          ? "text-neutral-900 dark:text-white"
                          : "text-neutral-500 group-hover:text-neutral-800 dark:text-neutral-400 dark:group-hover:text-neutral-200"
                      )}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="rounded-2xl border border-black/[0.07] bg-black/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">
                    Step {activeStep.number} of 0{PROCESS_STEPS.length}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-black/5 bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-300">
                    <Clock className="h-3 w-3 text-neutral-400" />
                    {activeStep.duration}
                  </span>
                </div>

                <h2 className="mt-2 text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                  {activeStep.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {activeStep.description}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-black/5 bg-white px-3.5 py-2.5 text-xs dark:border-white/10 dark:bg-neutral-900/70">
                  <FileCheck2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    strokeWidth={2}
                  />
                  <div>
                    <span className="font-semibold text-neutral-800 dark:text-neutral-100">
                      Key output:{" "}
                    </span>
                    <span className="text-neutral-600 dark:text-neutral-300">
                      {activeStep.output}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3.5 dark:border-white/10">
                  <button
                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-neutral-600 transition hover:bg-black/5 disabled:pointer-events-none disabled:opacity-35 dark:text-neutral-300 dark:hover:bg-white/10"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>
                  {activeIndex < PROCESS_STEPS.length - 1 ? (
                    <button
                      onClick={() =>
                        setActiveIndex((prev) =>
                          Math.min(PROCESS_STEPS.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-blue-600 transition hover:bg-blue-500/10 dark:text-blue-400"
                    >
                      Next step
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setTab("pricing")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3 py-1 text-xs font-medium text-white transition hover:bg-blue-600"
                    >
                      View pricing
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="rounded-2xl border border-black/[0.07] bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Included in Every Handover
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROCESS_DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div role="tabpanel" className="space-y-4">
            <div className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/5 dark:border-white/10 dark:bg-white/[0.02]">
              {PRICING.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-4",
                    item.popular && "bg-blue-500/[0.04] dark:bg-blue-500/[0.07]"
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                        {item.label}
                      </p>
                      {item.popular && (
                        <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-50">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-black/[0.07] bg-black/[0.02] p-4 sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.03]">
              <p className="max-w-md text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                Prices are starting benchmarks - final estimates depend on
                integrations, traffic scale, and timeline agreed after discovery.
              </p>
              <button
                onClick={() => openWindow("contact")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-600 active:scale-[0.98]"
              >
                Start a conversation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
