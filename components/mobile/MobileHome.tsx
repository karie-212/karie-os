"use client";

import { Monitor, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MOBILE_HOME_APPS } from "@/config/apps";
import { AppIcon } from "./AppIcon";
import { HomeIndicator } from "./HomeIndicator";
import { MobileDock } from "./MobileDock";
import { StatusBar } from "./StatusBar";

export function MobileHome() {
  const [showHint, setShowHint] = useState(true);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden md:hidden">
      <StatusBar />

      <div className="thin-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-3 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              KARIE
            </h1>
            <p className="text-sm font-medium text-white/70 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              Backend Developer
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-neutral-900/60 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available
          </span>
        </div>

        {showHint && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-neutral-900/65 px-3.5 py-2.5 text-xs text-white/85 backdrop-blur-xl">
            <span className="flex items-center gap-2">
              <Monitor className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>Open on desktop for the full macOS experience</span>
            </span>
            <button
              onClick={() => setShowHint(false)}
              aria-label="Dismiss desktop hint"
              className="rounded-full p-0.5 text-white/50 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5">
          {MOBILE_HOME_APPS.map((app) => (
            <AppIcon key={app.id} app={app} />
          ))}
        </div>

        <div className="mt-auto flex justify-center gap-4 pt-6">
          <Link
            href="/privacy"
            className="text-[11px] font-medium text-white/60 underline-offset-2 transition hover:text-white hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-[11px] font-medium text-white/60 underline-offset-2 transition hover:text-white hover:underline"
          >
            Terms of Service
          </Link>
        </div>
      </div>

      <MobileDock />
      <HomeIndicator />
    </div>
  );
}
