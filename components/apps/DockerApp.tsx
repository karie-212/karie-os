import { Box, Container, HardDrive, Layers } from "lucide-react";

const NAV_ITEMS = [
  { label: "Containers", icon: Container, active: true },
  { label: "Images", icon: Layers, active: false },
  { label: "Volumes", icon: HardDrive, active: false },
  { label: "Builds", icon: Box, active: false },
];

const CONTAINERS = [
  {
    name: "karie-api",
    image: "karie/api:latest",
    port: "8080:8080",
    status: "Running",
    dotClass: "bg-emerald-400",
  },
  {
    name: "karie-postgres",
    image: "postgres:16-alpine",
    port: "5432:5432",
    status: "Running",
    dotClass: "bg-emerald-400",
  },
  {
    name: "karie-redis",
    image: "redis:7-alpine",
    port: "6379:6379",
    status: "Running",
    dotClass: "bg-emerald-400",
  },
  {
    name: "karie-worker",
    image: "karie/worker:dev",
    port: "-",
    status: "Exited (0)",
    dotClass: "bg-neutral-500",
  },
];

export function DockerApp() {
  return (
    <div className="flex h-full flex-col bg-[#15181e] text-neutral-200">
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-44 shrink-0 border-r border-white/10 bg-[#111419] p-3 text-xs sm:block">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Docker Desktop
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className={
                    item.active
                      ? "flex items-center gap-2 rounded-lg bg-[#1d9bf0]/15 px-2.5 py-1.5 font-medium text-sky-300"
                      : "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-neutral-400"
                  }
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="thin-scrollbar min-w-0 flex-1 overflow-auto p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-neutral-100">Containers</h2>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
              3 running
            </span>
          </div>

          <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#1a1e26]">
            {CONTAINERS.map((container) => (
              <div
                key={container.name}
                className="flex flex-col justify-between gap-1.5 px-3.5 py-2.5 text-xs sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-medium text-neutral-100">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${container.dotClass}`} />
                    <span className="truncate font-mono">{container.name}</span>
                  </div>
                  <p className="mt-0.5 pl-4 font-mono text-[11px] text-neutral-500">
                    {container.image}
                  </p>
                </div>
                <div className="flex items-center gap-4 pl-4 font-mono text-[11px] text-neutral-400 sm:pl-0">
                  <span>{container.port}</span>
                  <span className="w-20 text-right text-neutral-300">
                    {container.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#111419] px-3 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Engine running
        </span>
        <span>Docker Compose v2</span>
      </div>
    </div>
  );
}
