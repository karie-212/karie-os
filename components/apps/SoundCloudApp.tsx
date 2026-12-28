"use client";

import {
  ExternalLink,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SoundCloudImageIcon } from "@/components/icons/AppIcons";
import { SOCIAL, SOUNDCLOUD_URL } from "@/config/content";
import { cn } from "@/lib/cn";

interface SoundCloudUser {
  username?: string;
  avatar_url?: string;
}

interface SoundCloudTrackRaw {
  id: number;
  title?: string;
  duration?: number;
  artwork_url?: string | null;
  permalink_url?: string;
  user?: SoundCloudUser;
}

interface SoundCloudProgressEvent {
  currentPosition: number;
  relativePosition: number;
}

interface SoundCloudWidgetInstance {
  bind: (
    event: string,
    listener: (payload?: SoundCloudProgressEvent) => void
  ) => void;
  unbind: (event: string) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  skip: (index: number) => void;
  seekTo: (milliseconds: number) => void;
  setVolume: (volume: number) => void;
  getSounds: (callback: (sounds: SoundCloudTrackRaw[]) => void) => void;
  getCurrentSound: (
    callback: (sound: SoundCloudTrackRaw | null) => void
  ) => void;
  getCurrentSoundIndex: (callback: (index: number) => void) => void;
}

interface SoundCloudGlobal {
  Widget: {
    (iframe: HTMLIFrameElement): SoundCloudWidgetInstance;
    Events: {
      READY: string;
      PLAY: string;
      PAUSE: string;
      FINISH: string;
      PLAY_PROGRESS: string;
      ERROR: string;
    };
  };
}

declare global {
  interface Window {
    SC?: SoundCloudGlobal;
  }
}

interface TrackItem {
  id: number;
  index: number;
  title: string;
  artist: string;
  durationMs: number;
  artwork: string | null;
  hydrated: boolean;
}

const SOUNDCLOUD_API_SRC = "https://w.soundcloud.com/player/api.js";

const SOUNDCLOUD_EMBED_URL = `https://w.soundcloud.com/player/?${new URLSearchParams({
  url: SOUNDCLOUD_URL,
  color: "#ff5500",
  auto_play: "false",
  hide_related: "true",
  show_comments: "false",
  show_user: "false",
  show_reposts: "false",
  show_teaser: "false",
  visual: "false",
}).toString()}`;

let scApiPromise: Promise<SoundCloudGlobal> | null = null;

function loadSoundCloudApi(): Promise<SoundCloudGlobal> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser environment required"));
  }
  if (window.SC?.Widget) {
    return Promise.resolve(window.SC);
  }
  if (scApiPromise) {
    return scApiPromise;
  }

  scApiPromise = new Promise<SoundCloudGlobal>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SOUNDCLOUD_API_SRC}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => {
        if (window.SC?.Widget) resolve(window.SC);
        else reject(new Error("SoundCloud API unavailable"));
      });
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load SoundCloud API"))
      );
      return;
    }

    const script = document.createElement("script");
    script.src = SOUNDCLOUD_API_SRC;
    script.async = true;
    script.onload = () => {
      if (window.SC?.Widget) {
        resolve(window.SC);
      } else {
        scApiPromise = null;
        reject(new Error("SoundCloud API unavailable"));
      }
    };
    script.onerror = () => {
      scApiPromise = null;
      reject(new Error("Failed to load SoundCloud API"));
    };
    document.head.appendChild(script);
  });

  return scApiPromise;
}

function upgradeArtwork(raw?: string | null): string | null {
  if (!raw) return null;
  return raw.replace("-large.", "-t300x300.");
}

function toTrackItem(sound: SoundCloudTrackRaw, index: number): TrackItem {
  const title = sound.title?.trim() ?? "";
  return {
    id: sound.id,
    index,
    title: title || `Track ${index + 1}`,
    artist: sound.user?.username?.trim() || `@${SOCIAL.soundcloud}`,
    durationMs: sound.duration ?? 0,
    artwork: upgradeArtwork(sound.artwork_url || sound.user?.avatar_url),
    hydrated: title.length > 0,
  };
}

function formatTime(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return "0:00";
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function SoundCloudApp() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<SoundCloudWidgetInstance | null>(null);

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [tracks, setTracks] = useState<TrackItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    let active = true;
    let boundWidget: SoundCloudWidgetInstance | null = null;
    let events: SoundCloudGlobal["Widget"]["Events"] | null = null;

    const timeoutId = window.setTimeout(() => {
      if (active) {
        setStatus((current) => (current === "loading" ? "error" : current));
      }
    }, 10000);

    const mergeSounds = (sounds: SoundCloudTrackRaw[]) => {
      setTracks((prev) =>
        (sounds ?? [])
          .filter((item) => item && typeof item.id === "number")
          .map((item, idx) => {
            const incoming = toTrackItem(item, idx);
            const existing = prev[idx];
            if (!incoming.hydrated && existing?.hydrated) {
              return existing;
            }
            return incoming;
          })
      );
    };

    const syncCurrentTrack = (widget: SoundCloudWidgetInstance) => {
      widget.getSounds((sounds) => {
        if (!active || !sounds) return;
        mergeSounds(sounds);
      });
      widget.getCurrentSoundIndex((idx) => {
        if (!active || typeof idx !== "number" || idx < 0) return;
        setCurrentIndex(idx);
        widget.getCurrentSound((sound) => {
          if (!active || !sound) return;
          setTracks((prev) => {
            const updated = toTrackItem(sound, idx);
            if (prev.length === 0) return [updated];
            return prev.map((item, i) =>
              i === idx || item.id === sound.id
                ? { ...updated, index: i }
                : item
            );
          });
        });
      });
    };

    loadSoundCloudApi()
      .then((SC) => {
        if (!active || !iframeRef.current) return;
        const widget = SC.Widget(iframeRef.current);
        widgetRef.current = widget;
        boundWidget = widget;
        events = SC.Widget.Events;

        widget.bind(events.READY, () => {
          if (!active) return;
          window.clearTimeout(timeoutId);
          widget.setVolume(80);
          widget.getSounds((sounds) => {
            if (!active) return;
            mergeSounds(sounds);
            setStatus("ready");
            syncCurrentTrack(widget);
          });
        });

        widget.bind(events.PLAY, () => {
          if (!active) return;
          setPlaying(true);
          syncCurrentTrack(widget);
        });

        widget.bind(events.PAUSE, () => {
          if (!active) return;
          setPlaying(false);
        });

        widget.bind(events.FINISH, () => {
          if (!active) return;
          setPlaying(false);
          setPositionMs(0);
        });

        widget.bind(events.PLAY_PROGRESS, (progress) => {
          if (!active || !progress) return;
          setPositionMs(progress.currentPosition);
        });

        widget.bind(events.ERROR, () => {
          if (!active) return;
          window.clearTimeout(timeoutId);
          setStatus("error");
        });
      })
      .catch(() => {
        if (active) {
          window.clearTimeout(timeoutId);
          setStatus("error");
        }
      });

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      if (boundWidget && events) {
        boundWidget.unbind(events.READY);
        boundWidget.unbind(events.PLAY);
        boundWidget.unbind(events.PAUSE);
        boundWidget.unbind(events.FINISH);
        boundWidget.unbind(events.PLAY_PROGRESS);
        boundWidget.unbind(events.ERROR);
      }
      widgetRef.current = null;
    };
  }, []);

  const currentTrack = tracks[currentIndex] ?? null;
  const visibleTracks = tracks.filter(
    (track) => track.hydrated || track.index === currentIndex
  );
  const remainingCount = Math.max(0, tracks.length - visibleTracks.length);
  const durationMs = currentTrack?.durationMs ?? 0;
  const progressPct =
    durationMs > 0 ? Math.min(100, (positionMs / durationMs) * 100) : 0;

  const handleTogglePlay = () => {
    widgetRef.current?.toggle();
  };

  const handleSelectTrack = (index: number) => {
    const widget = widgetRef.current;
    if (!widget) return;
    if (index === currentIndex) {
      widget.toggle();
      return;
    }
    setCurrentIndex(index);
    setPositionMs(0);
    widget.skip(index);
    widget.play();
  };

  const handlePrev = () => {
    const widget = widgetRef.current;
    if (!widget || tracks.length === 0) return;
    setPositionMs(0);
    widget.prev();
  };

  const handleNext = () => {
    const widget = widgetRef.current;
    if (!widget || tracks.length === 0) return;
    setPositionMs(0);
    widget.next();
  };

  const handleSeek = (nextMs: number) => {
    setPositionMs(nextMs);
    widgetRef.current?.seekTo(nextMs);
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    setMuted(nextVolume === 0);
    widgetRef.current?.setVolume(nextVolume);
  };

  const handleToggleMute = () => {
    if (muted) {
      const restored = volume > 0 ? volume : 80;
      setMuted(false);
      setVolume(restored);
      widgetRef.current?.setVolume(restored);
    } else {
      setMuted(true);
      widgetRef.current?.setVolume(0);
    }
  };

  return (
    <div className="relative flex h-full flex-col bg-[#141417] text-neutral-100">
      <iframe
        ref={iframeRef}
        title="SoundCloud audio engine"
        src={SOUNDCLOUD_EMBED_URL}
        allow="autoplay"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute h-px w-px opacity-0"
      />

      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#18181c] px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="h-5 w-5 shrink-0">
            <SoundCloudImageIcon />
          </div>
          <span className="truncate text-xs font-semibold text-neutral-100">
            SoundCloud
          </span>
          <span className="hidden truncate text-[11px] text-neutral-500 sm:inline">
            @{SOCIAL.soundcloud}
          </span>
        </div>

        <a
          href={SOUNDCLOUD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-neutral-200 transition hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5500]"
        >
          <span>Open</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {status === "loading" ? (
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading SoundCloud playlist"
          className="flex flex-1 flex-col gap-4 p-5"
        >
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 animate-pulse rounded-xl bg-white/[0.07]" />
            <div className="flex-1 space-y-2.5">
              <div className="h-4 w-48 animate-pulse rounded bg-white/[0.08]" />
              <div className="h-3 w-28 animate-pulse rounded bg-white/[0.05]" />
              <div className="h-8 w-36 animate-pulse rounded-full bg-white/[0.06]" />
            </div>
          </div>
          <div className="h-1.5 w-full animate-pulse rounded-full bg-white/[0.06]" />
          <div className="mt-2 space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-11 animate-pulse rounded-lg bg-white/[0.04]"
              />
            ))}
          </div>
        </div>
      ) : status === "error" ? (
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff5500]/15 text-[#ff6a1f]">
            <Music2 className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-semibold text-neutral-100">
            Unable to load SoundCloud player
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-neutral-400">
            Your browser or network may be blocking embedded audio widgets. You
            can listen directly on SoundCloud.
          </p>
          <a
            href={SOUNDCLOUD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ff5500] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ff6a1f]"
          >
            <span>Open on SoundCloud</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <>
          <div className="shrink-0 border-b border-white/[0.08] bg-gradient-to-b from-[#1d1c21] to-[#141417] p-5">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/[0.06] shadow-lg ring-1 ring-white/10">
                {currentTrack?.artwork ? (
                  <Image
                    src={currentTrack.artwork}
                    alt={currentTrack.title}
                    fill
                    unoptimized
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-neutral-500">
                    <Music2 className="h-7 w-7" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold tracking-tight text-neutral-50">
                  {currentTrack?.title ?? "SoundCloud Playlist"}
                </p>
                <p className="mt-0.5 truncate text-xs text-neutral-400">
                  {currentTrack?.artist ?? `@${SOCIAL.soundcloud}`}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous track"
                      onClick={handlePrev}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/[0.08] hover:text-white"
                    >
                      <SkipBack className="h-4 w-4 fill-current" />
                    </button>

                    <button
                      type="button"
                      aria-label={playing ? "Pause" : "Play"}
                      onClick={handleTogglePlay}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff5500] text-white shadow-md shadow-[#ff5500]/25 transition hover:bg-[#ff6a1f] active:scale-95"
                    >
                      {playing ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label="Next track"
                      onClick={handleNext}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/[0.08] hover:text-white"
                    >
                      <SkipForward className="h-4 w-4 fill-current" />
                    </button>
                  </div>

                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      aria-label={muted ? "Unmute" : "Mute"}
                      onClick={handleToggleMute}
                      className="rounded-md p-1 text-neutral-400 transition hover:bg-white/[0.07] hover:text-neutral-100"
                    >
                      {muted || volume === 0 ? (
                        <VolumeX className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={muted ? 0 : volume}
                      onChange={(event) =>
                        handleVolumeChange(Number(event.target.value))
                      }
                      aria-label="Volume"
                      className="h-1 w-20 cursor-pointer accent-[#ff5500]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="relative flex h-4 items-center">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#ff5500] transition-[width] duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.max(durationMs, 1)}
                  value={Math.min(positionMs, durationMs)}
                  onChange={(event) => handleSeek(Number(event.target.value))}
                  aria-label="Seek track position"
                  disabled={durationMs <= 0}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
              <div className="mt-0.5 flex items-center justify-between text-[11px] tabular-nums text-neutral-500">
                <span>{formatTime(positionMs)}</span>
                <span>{formatTime(durationMs)}</span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#16161a] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
            <span>Playlist</span>
            <span className="tabular-nums">
              {tracks.length} {tracks.length === 1 ? "track" : "tracks"}
            </span>
          </div>

          <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto divide-y divide-white/[0.04]">
            {visibleTracks.map((track) => {
              const isCurrent = track.index === currentIndex;
              return (
                <button
                  key={`${track.id}-${track.index}`}
                  type="button"
                  onClick={() => handleSelectTrack(track.index)}
                  className={cn(
                    "group flex w-full items-center gap-3 px-4 py-2.5 text-left transition",
                    isCurrent
                      ? "bg-[#ff5500]/[0.1]"
                      : "hover:bg-white/[0.035]"
                  )}
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 text-center text-[11px] tabular-nums",
                      isCurrent
                        ? "font-semibold text-[#ff6a1f]"
                        : "text-neutral-500 group-hover:text-neutral-300"
                    )}
                  >
                    {isCurrent && playing ? "▸" : track.index + 1}
                  </span>

                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-md bg-white/[0.06] ring-1 ring-white/[0.08]">
                    {track.artwork ? (
                      <Image
                        src={track.artwork}
                        alt={track.title}
                        fill
                        unoptimized
                        sizes="36px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-neutral-500">
                        <Music2 className="h-4 w-4" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "truncate text-xs font-medium",
                        isCurrent ? "text-[#ff7733]" : "text-neutral-200"
                      )}
                    >
                      {track.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-neutral-500">
                      {track.artist}
                    </p>
                  </div>

                  {track.durationMs > 0 && (
                    <span className="shrink-0 text-[11px] tabular-nums text-neutral-500">
                      {formatTime(track.durationMs)}
                    </span>
                  )}
                </button>
              );
            })}

            {remainingCount > 0 && (
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-neutral-500">
                <span>
                  +{remainingCount} more tracks (use Next or open full playlist)
                </span>
                <a
                  href={SOUNDCLOUD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#ff6a1f] transition hover:text-[#ff8547]"
                >
                  <span>View all</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
