"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Layers,
  LayoutGrid,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { APP_LIST } from "@/config/apps";
import {
  GITHUB_URL,
  INSTAGRAM_URL,
  SOCIAL,
  SOUNDCLOUD_URL,
  TIKTOK_URL,
} from "@/config/content";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { resetIconPositions } from "@/hooks/use-icon-positions";
import { cn } from "@/lib/cn";
import { useToast } from "@/providers/toast-provider";
import { useWindowManager } from "@/providers/window-manager";
import type { WindowId } from "@/types/app";

const APP_KEYWORDS: Partial<Record<WindowId, string>> = {
  about: "bio profile backend developer karie resume",
  work: "finder projects portfolio files",
  process: "pricing rates workflow discovery architecture",
  calendar: "dates schedule holidays month",
  photos: "gallery images pictures",
  contact: "email hire message social",
  appstore: "apps tools stack",
  terminal: "zsh shell cli bash commands",
  vscode: "editor code typescript",
  zed: "editor code rust",
  orca: "ade worktrees agent",
  docker: "containers compose postgres redis",
  claude: "ai assistant opus sonnet chat",
  fork: "git commits diff branches",
  soundcloud: "music playlist audio lofi songs",
};

interface SpotlightItem {
  id: string;
  section: "Applications" | "Quick Actions" | "Links";
  title: string;
  subtitle: string;
  keywords: string;
  Icon?: ComponentType;
  badgeIcon?:
    | "copy"
    | "stacks"
    | "cleanup"
    | "lock"
    | "mission"
    | "restart"
    | "external";
  run: () => void;
}

function SpotlightPanel() {
  const {
    openWindow,
    closeSpotlight,
    toggleStacks,
    useStacks,
    lockScreen,
    openMissionControl,
    restartSystem,
  } = useWindowManager();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<SpotlightItem[]>(() => {
    const appItems: SpotlightItem[] = APP_LIST.map((app) => ({
      id: `app-${app.id}`,
      section: "Applications",
      title: app.shortLabel,
      subtitle: app.title,
      keywords: `${app.shortLabel} ${app.title} ${APP_KEYWORDS[app.id] ?? ""}`.toLowerCase(),
      Icon: app.Icon,
      run: () => {
        closeSpotlight();
        openWindow(app.id);
      },
    }));

    const actionItems: SpotlightItem[] = [
      {
        id: "action-copy-email",
        section: "Quick Actions",
        title: "Copy Email Address",
        subtitle: SOCIAL.email,
        keywords: `copy email mail contact ${SOCIAL.email}`.toLowerCase(),
        badgeIcon: "copy",
        run: () => {
          closeSpotlight();
          navigator.clipboard?.writeText(SOCIAL.email).catch(() => {});
          showToast(`Copied ${SOCIAL.email}`);
        },
      },
      {
        id: "action-clean-desktop",
        section: "Quick Actions",
        title: "Clean Up Desktop",
        subtitle: "Reset desktop folder positions",
        keywords: "clean up desktop reset icons arrange".toLowerCase(),
        badgeIcon: "cleanup",
        run: () => {
          closeSpotlight();
          resetIconPositions();
          showToast("Desktop cleaned up");
        },
      },
      {
        id: "action-toggle-stacks",
        section: "Quick Actions",
        title: useStacks ? "Turn Off Desktop Stacks" : "Use Desktop Stacks",
        subtitle: "Group desktop folders by category",
        keywords: "stacks group desktop folders".toLowerCase(),
        badgeIcon: "stacks",
        run: () => {
          closeSpotlight();
          toggleStacks();
        },
      },
      {
        id: "action-mission-control",
        section: "Quick Actions",
        title: "Mission Control",
        subtitle: "View all open windows at a glance",
        keywords: "mission control expose windows overview".toLowerCase(),
        badgeIcon: "mission",
        run: () => {
          openMissionControl();
        },
      },
      {
        id: "action-lock-screen",
        section: "Quick Actions",
        title: "Lock Screen",
        subtitle: "Switch to macOS Lock Screen",
        keywords: "lock screen sleep privacy".toLowerCase(),
        badgeIcon: "lock",
        run: () => {
          lockScreen();
        },
      },
      {
        id: "action-restart",
        section: "Quick Actions",
        title: "Restart Mac",
        subtitle: "Reboot with macOS boot screen",
        keywords: "restart reboot boot load screen".toLowerCase(),
        badgeIcon: "restart",
        run: () => {
          restartSystem();
        },
      },
    ];

    const linkItems: SpotlightItem[] = [
      {
        id: "link-github",
        section: "Links",
        title: "GitHub",
        subtitle: `@${SOCIAL.github}`,
        keywords: `github code repo ${SOCIAL.github}`.toLowerCase(),
        badgeIcon: "external",
        run: () => {
          closeSpotlight();
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "link-soundcloud",
        section: "Links",
        title: "SoundCloud Playlist",
        subtitle: `@${SOCIAL.soundcloud}`,
        keywords: `soundcloud music playlist ${SOCIAL.soundcloud}`.toLowerCase(),
        badgeIcon: "external",
        run: () => {
          closeSpotlight();
          window.open(SOUNDCLOUD_URL, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "link-tiktok",
        section: "Links",
        title: "TikTok",
        subtitle: `@${SOCIAL.tiktok}`,
        keywords: `tiktok social ${SOCIAL.tiktok}`.toLowerCase(),
        badgeIcon: "external",
        run: () => {
          closeSpotlight();
          window.open(TIKTOK_URL, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "link-instagram",
        section: "Links",
        title: "Instagram",
        subtitle: `@${SOCIAL.instagram}`,
        keywords: `instagram social ${SOCIAL.instagram}`.toLowerCase(),
        badgeIcon: "external",
        run: () => {
          closeSpotlight();
          window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...appItems, ...actionItems, ...linkItems];
  }, [
    closeSpotlight,
    lockScreen,
    openMissionControl,
    openWindow,
    restartSystem,
    showToast,
    toggleStacks,
    useStacks,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  const sections = useMemo(() => {
    const grouped: Array<{
      label: SpotlightItem["section"];
      entries: Array<{ item: SpotlightItem; index: number }>;
    }> = [];
    filtered.forEach((item, index) => {
      const existing = grouped.find((g) => g.label === item.section);
      if (existing) {
        existing.entries.push({ item, index });
      } else {
        grouped.push({ label: item.section, entries: [{ item, index }] });
      }
    });
    return grouped;
  }, [filtered]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[safeIndex]?.run();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.14 }}
        onClick={closeSpotlight}
        className="fixed inset-0 z-[205] bg-black/25 backdrop-blur-[2px]"
      />

      <motion.div
        role="dialog"
        aria-label="Spotlight Search"
        initial={{ opacity: 0, scale: 0.96, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="fixed inset-x-0 top-[15vh] z-[210] mx-auto w-[min(600px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/85 text-white shadow-2xl shadow-black/60 backdrop-blur-2xl backdrop-saturate-150"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search
            className="h-5 w-5 shrink-0 text-white/55"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={filtered.length > 0}
            aria-controls="spotlight-results"
            aria-activedescendant={
              filtered[safeIndex]
                ? `spotlight-opt-${filtered[safeIndex].id}`
                : undefined
            }
            aria-label="Spotlight Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Spotlight Search"
            className="min-w-0 flex-1 bg-transparent text-[17px] font-normal text-white placeholder:text-white/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div
          id="spotlight-results"
          role="listbox"
          className="thin-scrollbar max-h-[340px] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-white/75">
                No results for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-white/40">
                Try searching for an app like VS Code, SoundCloud, or Contact.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {sections.map((section) => (
                <div key={section.label}>
                  <p className="px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-white/40">
                    {section.label}
                  </p>
                  <div className="space-y-0.5">
                    {section.entries.map(({ item, index }) => {
                      const active = index === safeIndex;
                      const AppIcon = item.Icon;
                      return (
                        <button
                          key={item.id}
                          id={`spotlight-opt-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={item.run}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                            active
                              ? "bg-white/[0.11] text-white ring-1 ring-inset ring-white/[0.08]"
                              : "text-white/85 hover:bg-white/[0.06]"
                          )}
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md">
                            {AppIcon ? (
                              <span className="h-6 w-6">
                                <AppIcon />
                              </span>
                            ) : item.badgeIcon === "copy" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </span>
                            ) : item.badgeIcon === "stacks" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <Layers className="h-3.5 w-3.5" />
                              </span>
                            ) : item.badgeIcon === "cleanup" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <Sparkles className="h-3.5 w-3.5" />
                              </span>
                            ) : item.badgeIcon === "mission" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <LayoutGrid className="h-3.5 w-3.5" />
                              </span>
                            ) : item.badgeIcon === "lock" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <Lock className="h-3.5 w-3.5" />
                              </span>
                            ) : item.badgeIcon === "restart" ? (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                              </span>
                            ) : (
                              <span
                                className={cn(
                                  "flex h-6 w-6 items-center justify-center rounded-md",
                                  active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.08] text-white/70"
                                )}
                              >
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13.5px] font-medium leading-tight">
                              {item.title}
                            </span>
                            <span
                              className={cn(
                                "block truncate text-[11px]",
                                active ? "text-white/60" : "text-white/40"
                              )}
                            >
                              {item.subtitle}
                            </span>
                          </span>

                          {active && (
                            <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/70">
                              ↵
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-black/20 px-4 py-2 text-[11px] text-white/45">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
          </div>
          <span>Esc Close</span>
        </div>
      </motion.div>
    </>
  );
}

export function Spotlight() {
  const { spotlightOpen, closeSpotlight, toggleSpotlight, locked, restarting } =
    useWindowManager();

  useEscapeKey(spotlightOpen && !locked && !restarting, closeSpotlight);

  const handleGlobalShortcut = useCallback(
    (event: KeyboardEvent) => {
      if (locked || restarting) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleSpotlight();
      }
    },
    [locked, restarting, toggleSpotlight]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, [handleGlobalShortcut]);

  return (
    <AnimatePresence>{spotlightOpen && <SpotlightPanel />}</AnimatePresence>
  );
}
