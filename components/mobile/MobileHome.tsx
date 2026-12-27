"use client";

import Link from "next/link";
import { MOBILE_HOME_APPS } from "@/config/apps";
import { AppIcon } from "./AppIcon";
import { HomeIndicator } from "./HomeIndicator";
import { MobileDock } from "./MobileDock";
import { StatusBar } from "./StatusBar";

export function MobileHome() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-indigo-100 via-sky-50 to-white md:hidden dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      <div className="pointer-events-none absolute left-1/2 top-0 z-20 h-7 w-36 -translate-x-1/2 rounded-b-2xl bg-black" />

      <StatusBar />

      <div className="flex flex-1 flex-col px-6 pt-10">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            KARIE
          </h1>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            Backend Developer
          </p>
        </div>

        <div className="mt-9 grid grid-cols-4 gap-x-3 gap-y-6">
          {MOBILE_HOME_APPS.map((app) => (
            <AppIcon key={app.id} app={app} />
          ))}
        </div>

        <div className="mt-auto flex justify-center gap-4 pb-3">
          <Link
            href="/privacy"
            className="text-[11px] font-medium text-neutral-500 underline-offset-2 transition hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-[11px] font-medium text-neutral-500 underline-offset-2 transition hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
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
