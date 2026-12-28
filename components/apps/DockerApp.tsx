"use client";

import { PanelBottom, PanelLeft, Play, Square } from "lucide-react";
import { useState } from "react";
import {
  TitlebarIconButton,
  WindowTitlebarActions,
} from "@/components/window/DesktopWindow";
import { cn } from "@/lib/cn";

type DockerSection = "containers" | "images" | "volumes";

interface ContainerRow {
  name: string;
  image: string;
  port: string;
  running: boolean;
}

const INITIAL_CONTAINERS: ContainerRow[] = [
  { name: "karie-api", image: "karie/api:latest", port: "8080:8080", running: true },
  { name: "karie-postgres", image: "postgres:16-alpine", port: "5432:5432", running: true },
  { name: "karie-redis", image: "redis:7-alpine", port: "6379:6379", running: true },
  { name: "karie-worker", image: "karie/worker:dev", port: "-", running: false },
];

const IMAGES = [
  { name: "postgres", tag: "16-alpine", size: "243 MB" },
  { name: "redis", tag: "7-alpine", size: "41 MB" },
  { name: "karie/api", tag: "latest", size: "118 MB" },
];

const VOLUMES = [
  { name: "karie_pgdata", driver: "local", size: "612 MB" },
  { name: "karie_redis_data", driver: "local", size: "18 MB" },
];

const NAV_ITEMS: Array<{ id: DockerSection; label: string }> = [
  { id: "containers", label: "Containers" },
  { id: "images", label: "Images" },
  { id: "volumes", label: "Volumes" },
];

const ENGINE_LOGS = [
  "karie-postgres | database system is ready to accept connections",
  "karie-redis    | Ready to accept connections tcp",
  "karie-api      | listening on :8080 (healthcheck ok)",
];

export function DockerApp() {
  const [section, setSection] = useState<DockerSection>("containers");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [logsOpen, setLogsOpen] = useState(false);
  const [containers, setContainers] = useState(INITIAL_CONTAINERS);

  const runningCount = containers.filter((c) => c.running).length;

  const toggleContainer = (name: string) => {
    setContainers((prev) =>
      prev.map((item) =>
        item.name === name ? { ...item, running: !item.running } : item
      )
    );
  };

  return (
    <div className="flex h-full bg-[#15181e] text-neutral-200">
      <WindowTitlebarActions>
        <TitlebarIconButton
          label="Toggle Sidebar"
          active={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Logs Drawer"
          active={logsOpen}
          onClick={() => setLogsOpen((open) => !open)}
        >
          <PanelBottom className="h-3.5 w-3.5" />
        </TitlebarIconButton>
      </WindowTitlebarActions>

      {sidebarOpen && (
        <aside className="hidden w-48 shrink-0 flex-col border-r border-white/[0.08] bg-[#111419] p-3 text-xs sm:flex">
          <p className="mb-3 px-1.5 font-semibold text-neutral-100">Docker</p>

          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition",
                      active
                        ? "bg-[#1d9bf0]/15 font-medium text-sky-300"
                        : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10.5px] tabular-nums opacity-70">
                      {item.id === "containers"
                        ? containers.length
                        : item.id === "images"
                          ? IMAGES.length
                          : VOLUMES.length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto border-t border-white/[0.08] pt-3 text-[11px] text-neutral-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Engine running
            </span>
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#13161c] px-4 text-xs">
          <h1 className="font-semibold text-neutral-100">
            {NAV_ITEMS.find((item) => item.id === section)?.label}
          </h1>
          {section === "containers" && (
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
              {runningCount} running
            </span>
          )}
        </div>

        <div className="thin-scrollbar min-w-0 flex-1 overflow-auto p-4">
          {section === "containers" && (
            <div className="divide-y divide-white/[0.07] overflow-hidden rounded-xl border border-white/[0.08] bg-[#1a1e26]">
              {containers.map((container) => (
                <div
                  key={container.name}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-medium text-neutral-100">
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          container.running
                            ? "bg-emerald-400"
                            : "bg-neutral-500"
                        )}
                      />
                      <span className="truncate font-mono">
                        {container.name}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-4 font-mono text-[11px] text-neutral-500">
                      {container.image}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-neutral-400">
                    <span className="hidden sm:inline">{container.port}</span>
                    <span className="w-16 text-right text-neutral-300">
                      {container.running ? "Running" : "Stopped"}
                    </span>
                    <button
                      type="button"
                      aria-label={
                        container.running
                          ? `Stop ${container.name}`
                          : `Start ${container.name}`
                      }
                      onClick={() => toggleContainer(container.name)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-300 transition hover:bg-white/[0.1] hover:text-white"
                    >
                      {container.running ? (
                        <Square className="h-3 w-3" />
                      ) : (
                        <Play className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "images" && (
            <div className="divide-y divide-white/[0.07] overflow-hidden rounded-xl border border-white/[0.08] bg-[#1a1e26]">
              {IMAGES.map((image) => (
                <div
                  key={`${image.name}:${image.tag}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-xs"
                >
                  <div className="min-w-0">
                    <span className="text-neutral-100">{image.name}</span>
                    <span className="ml-2 rounded bg-white/[0.07] px-1.5 py-0.5 text-[10.5px] text-neutral-400">
                      {image.tag}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-neutral-400">
                    {image.size}
                  </span>
                </div>
              ))}
            </div>
          )}

          {section === "volumes" && (
            <div className="divide-y divide-white/[0.07] overflow-hidden rounded-xl border border-white/[0.08] bg-[#1a1e26]">
              {VOLUMES.map((volume) => (
                <div
                  key={volume.name}
                  className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-xs"
                >
                  <div className="min-w-0">
                    <span className="text-neutral-100">{volume.name}</span>
                    <span className="ml-2 text-[11px] text-neutral-500">
                      {volume.driver}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-neutral-400">
                    {volume.size}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {logsOpen && (
          <div className="h-32 shrink-0 border-t border-white/[0.08] bg-[#111419] px-4 py-2.5 font-mono text-[11.5px] leading-5">
            <p className="mb-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
              Compose Logs
            </p>
            {ENGINE_LOGS.map((line) => (
              <p key={line} className="truncate text-neutral-400">
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
