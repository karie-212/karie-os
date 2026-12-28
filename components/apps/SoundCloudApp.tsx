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
import { useEffect, useMemo, useRef, useState } from "react";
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

const WAVEFORM_BARS = 72;

// Deterministic per-track waveform profile (SoundCloud's w1.sndcdn.com JSON blocks browser CORS).
function generateWaveformBars(seed: number, count = WAVEFORM_BARS): number[] {
  let state = (seed ^ 0x9e3779b9) >>> 0;
  const nextRand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0xffffffff;
  };

  const bars: number[] = [];
  let prev = 0.45;
  for (let i = 0; i < count; i += 1) {
    const pos = i / (count - 1);
    const edgeFade =
      pos < 0.08
        ? 0.45 + (pos / 0.08) * 0.55
        : pos > 0.9
          ? 0.4 + ((1 - pos) / 0.1) * 0.6
          : 1;
    const phraseWave =
      0.72 + 0.24 * Math.sin(pos * Math.PI * 5 + (seed % 7)) * Math.cos(pos * Math.PI * 2);
    const raw = 0.22 + nextRand() * 0.78;
    const smoothed = prev * 0.34 + raw * 0.66;
    prev = smoothed;
    bars.push(Math.max(0.14, Math.min(1, smoothed * phraseWave * edgeFade)));
  }
  return bars;
}

interface WaveformProps {
  seed: number;
  progressPct: number;
  durationMs: number;
  positionMs: number;
  onSeek: (targetMs: number) => void;
}

function SoundCloudWaveform({
  seed,
  progressPct,
  durationMs,
  positionMs,
  onSeek,
}: WaveformProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [hoverPct, setHoverPct] = useState<number | null>(null);

  const bars = useMemo(() => generateWaveformBars(seed), [seed]);

  const pctFromClientX = (clientX: number): number => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return 0;
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  };

  const seekAtClientX = (clientX: number) => {
    if (durationMs <= 0) return;
    const pct = pctFromClientX(clientX);
    setHoverPct(pct);
    onSeek((pct / 100) * durationMs);
  };

  return (
    <div className="relative select-none">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={durationMs > 0 ? 0 : -1}
        aria-label="Waveform seek bar"
        aria-valuemin={0}
        aria-valuemax={Math.round(durationMs / 1000)}
        aria-valuenow={Math.round(positionMs / 1000)}
        onPointerDown={(event) => {
          if (durationMs <= 0) return;
          draggingRef.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          seekAtClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          const pct = pctFromClientX(event.clientX);
          setHoverPct(pct);
          if (draggingRef.current) {
            seekAtClientX(event.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          if (!draggingRef.current) setHoverPct(null);
        }}
        onKeyDown={(event) => {
          if (durationMs <= 0) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            onSeek(Math.min(durationMs, positionMs + 5000));
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            onSeek(Math.max(0, positionMs - 5000));
          }
        }}
        className="relative flex h-[66px] w-full cursor-pointer items-stretch gap-[2px] outline-none focus-visible:ring-1 focus-visible:ring-[#ff5500]"
      >
        {bars.map((amp, index) => {
          const barPct = ((index + 0.5) / bars.length) * 100;
          const isPlayed = barPct <= progressPct;
          const isHoverPreview =
            hoverPct !== null &&
            ((hoverPct > progressPct &&
              barPct > progressPct &&
              barPct <= hoverPct) ||
              (hoverPct < progressPct &&
                barPct <= progressPct &&
                barPct > hoverPct));

          const upperHeight = `${Math.round(amp * 100)}%`;
          const lowerHeight = `${Math.round(amp * 100)}%`;

          return (
            <span
              key={index}
              className="flex h-full flex-1 flex-col justify-center"
            >
              <span className="flex h-[68%] items-end">
                <span
                  style={{ height: upperHeight }}
                  className={cn(
                    "w-full rounded-t-[1px] transition-colors duration-75",
                    isPlayed
                      ? isHoverPreview
                        ? "bg-[#ff8547]"
                        : "bg-[#ff5500]"
                      : isHoverPreview
                        ? "bg-[#ff7733]/85"
                        : "bg-white/75"
                  )}
                />
              </span>
              <span className="h-[1px] shrink-0" />
              <span className="flex h-[30%] items-start">
                <span
                  style={{ height: lowerHeight }}
                  className={cn(
                    "w-full rounded-b-[1px] transition-colors duration-75",
                    isPlayed
                      ? isHoverPreview
                        ? "bg-[#ff8547]/45"
                        : "bg-[#ff5500]/40"
                      : isHoverPreview
                        ? "bg-[#ff7733]/40"
                        : "bg-white/25"
                  )}
                />
              </span>
            </span>
          );
        })}

        {hoverPct !== null && durationMs > 0 && (
          <span
            aria-hidden="true"
            style={{ left: `${hoverPct}%` }}
            className="pointer-events-none absolute -top-1 -translate-x-1/2 -translate-y-full rounded bg-black/85 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white ring-1 ring-white/15"
          >
            {formatTime((hoverPct / 100) * durationMs)}
          </span>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-[18px] left-0 rounded bg-black/75 px-1 py-px text-[10px] font-medium tabular-nums text-[#ff6a1f]">
        {formatTime(positionMs)}
      </div>
      {durationMs > 0 && (
        <div className="pointer-events-none absolute bottom-[18px] right-0 rounded bg-black/75 px-1 py-px text-[10px] font-medium tabular-nums text-neutral-300">
          {formatTime(durationMs)}
        </div>
      )}
    </div>
  );
}

export function SoundCloudApp() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<SoundCloudWidgetInstance | null>(null);
  const seekingRef = useRef(false);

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
          if (!active || !progress || seekingRef.current) return;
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

      {status === "ready" ? (
        <div className="relative shrink-0 overflow-hidden border-b border-white/[0.08] bg-[#17171c] px-4 py-3.5">
          {currentTrack?.artwork && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 blur-2xl saturate-150"
            >
              <Image
                src={currentTrack.artwork}
                alt=""
                fill
                unoptimized
                sizes="640px"
                className="scale-110 object-cover"
              />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#18181d]/75 via-[#151519]/85 to-[#141417]/95"
          />

          <div className="relative z-10 flex items-stretch gap-4">
            <div className="relative h-[112px] w-[112px] shrink-0 overflow-hidden rounded-lg bg-white/[0.06] shadow-xl ring-1 ring-white/15">
              {currentTrack?.artwork ? (
                <Image
                  src={currentTrack.artwork}
                  alt={currentTrack.title}
                  fill
                  unoptimized
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-neutral-500">
                  <Music2 className="h-7 w-7" />
                </div>
              )}
            </div>

            <div className="flex h-[112px] min-w-0 flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold leading-tight tracking-tight text-white">
                    {currentTrack?.title ?? "SoundCloud Playlist"}
                  </p>
                  <p className="mt-1 truncate text-xs leading-none text-neutral-400">
                    {currentTrack?.artist ?? `@${SOCIAL.soundcloud}`}
                  </p>
                </div>

                <a
                  href={SOUNDCLOUD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open playlist on SoundCloud"
                  className="group/open relative -mr-2 -mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/[0.08] hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5500]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-full z-20 mt-1.5 whitespace-nowrap rounded-md bg-[#1f1f24]/95 px-2 py-1 text-[11px] font-medium text-neutral-100 opacity-0 shadow-lg ring-1 ring-white/15 backdrop-blur-md transition-opacity duration-150 group-hover/open:opacity-100 group-focus-visible/open:opacity-100"
                  >
                    Open playlist on SoundCloud
                  </span>
                </a>
              </div>

              <SoundCloudWaveform
                seed={currentTrack?.id ?? 1}
                progressPct={progressPct}
                durationMs={durationMs}
                positionMs={positionMs}
                onSeek={handleSeek}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#18181c] px-4">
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
            aria-label="Open playlist on SoundCloud"
            className="group/open relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/[0.08] hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5500]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-full z-20 mt-1.5 whitespace-nowrap rounded-md bg-[#1f1f24]/95 px-2 py-1 text-[11px] font-medium text-neutral-100 opacity-0 shadow-lg ring-1 ring-white/15 backdrop-blur-md transition-opacity duration-150 group-hover/open:opacity-100 group-focus-visible/open:opacity-100"
            >
              Open playlist on SoundCloud
            </span>
          </a>
        </div>
      )}

      {status === "loading" ? (
        <div
          role="status"
          aria-busy="true"
          aria-label="Loading SoundCloud playlist"
          className="flex flex-1 flex-col gap-2.5 p-4"
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-12 animate-pulse rounded-lg bg-white/[0.04]"
            />
          ))}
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
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#16161a] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
            <span>Playlist</span>
            <span className="tabular-nums">
              {tracks.length} {tracks.length === 1 ? "track" : "tracks"}
            </span>
          </div>

          <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto divide-y divide-white/[0.04]">
            {visibleTracks.map((track) => {
              const isCurrent = track.index === currentIndex;
              const isPlayingCurrent = isCurrent && playing;
              return (
                <button
                  key={`${track.id}-${track.index}`}
                  type="button"
                  onClick={() => handleSelectTrack(track.index)}
                  className="group flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/[0.04]"
                >
                  <span className="flex w-5 shrink-0 items-center justify-center">
                    {isPlayingCurrent ? (
                      <Pause
                        className="h-3.5 w-3.5 fill-current text-white"
                        aria-hidden="true"
                      />
                    ) : (
                      <>
                        <span
                          className={cn(
                            "text-[11px] tabular-nums group-hover:hidden",
                            isCurrent
                              ? "font-semibold text-[#ff7733]"
                              : "text-neutral-500"
                          )}
                        >
                          {track.index + 1}
                        </span>
                        <Play
                          className="hidden h-3.5 w-3.5 fill-current text-white group-hover:block"
                          aria-hidden="true"
                        />
                      </>
                    )}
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

          <div className="flex shrink-0 items-center gap-3 border-t border-white/[0.08] bg-[#18181c] px-4 py-2.5">
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label="Previous track"
                onClick={handlePrev}
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                <SkipBack className="h-3.5 w-3.5 fill-current" />
              </button>

              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={handleTogglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-950 shadow-md shadow-black/30 transition hover:bg-neutral-200 active:scale-95"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                )}
              </button>

              <button
                type="button"
                aria-label="Next track"
                onClick={handleNext}
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                <SkipForward className="h-3.5 w-3.5 fill-current" />
              </button>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-[#ff6a1f]">
                {formatTime(positionMs)}
              </span>

              <div className="group/seek relative flex h-4 min-w-0 flex-1 items-center">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/15 transition-[height] duration-150 group-hover/seek:h-1.5">
                  <div
                    className="h-full rounded-full bg-[#ff5500]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                {durationMs > 0 && (
                  <span
                    aria-hidden="true"
                    style={{ left: `${progressPct}%` }}
                    className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-[#ff5500] opacity-0 shadow-sm shadow-black/60 transition-[opacity,transform] duration-150 group-hover/seek:scale-100 group-hover/seek:opacity-100 group-focus-within/seek:scale-100 group-focus-within/seek:opacity-100"
                  />
                )}
                <input
                  type="range"
                  min={0}
                  max={Math.max(durationMs, 1)}
                  value={Math.min(positionMs, durationMs)}
                  onPointerDown={() => {
                    seekingRef.current = true;
                  }}
                  onChange={(event) => {
                    const nextMs = Number(event.target.value);
                    setPositionMs(nextMs);
                    if (!seekingRef.current) {
                      widgetRef.current?.seekTo(nextMs);
                    }
                  }}
                  onPointerUp={(event) => {
                    seekingRef.current = false;
                    widgetRef.current?.seekTo(Number(event.currentTarget.value));
                  }}
                  onPointerCancel={() => {
                    seekingRef.current = false;
                  }}
                  aria-label="Seek track position"
                  disabled={durationMs <= 0}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>

              <span className="w-8 shrink-0 text-[11px] tabular-nums text-neutral-400">
                {formatTime(durationMs)}
              </span>
            </div>

            <div className="group/vol relative flex shrink-0 items-center">
              <button
                type="button"
                aria-label={muted ? "Unmute" : "Mute"}
                onClick={handleToggleMute}
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition hover:bg-white/[0.08] hover:text-neutral-100"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <div className="pointer-events-none absolute bottom-full left-1/2 z-20 -translate-x-1/2 pb-2 opacity-0 transition duration-150 group-hover/vol:pointer-events-auto group-hover/vol:opacity-100 group-focus-within/vol:pointer-events-auto group-focus-within/vol:opacity-100">
                <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#1d1d22] px-2.5 py-3 shadow-xl shadow-black/50">
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Volume"
                    aria-orientation="vertical"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={muted ? 0 : volume}
                    onPointerDown={(event) => {
                      const rect = event.currentTarget.getBoundingClientRect();
                      event.currentTarget.setPointerCapture(event.pointerId);
                      const pct = Math.round(
                        Math.max(
                          0,
                          Math.min(
                            100,
                            ((rect.bottom - event.clientY) / rect.height) * 100
                          )
                        )
                      );
                      handleVolumeChange(pct);
                    }}
                    onPointerMove={(event) => {
                      if (event.buttons !== 1) return;
                      const rect = event.currentTarget.getBoundingClientRect();
                      const pct = Math.round(
                        Math.max(
                          0,
                          Math.min(
                            100,
                            ((rect.bottom - event.clientY) / rect.height) * 100
                          )
                        )
                      );
                      handleVolumeChange(pct);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowUp" || event.key === "ArrowRight") {
                        event.preventDefault();
                        handleVolumeChange(Math.min(100, (muted ? 0 : volume) + 5));
                      } else if (
                        event.key === "ArrowDown" ||
                        event.key === "ArrowLeft"
                      ) {
                        event.preventDefault();
                        handleVolumeChange(Math.max(0, (muted ? 0 : volume) - 5));
                      }
                    }}
                    className="relative flex h-24 w-4 cursor-pointer justify-center outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                  >
                    <div className="relative h-full w-1 overflow-hidden rounded-full bg-white/15">
                      <div
                        className="absolute inset-x-0 bottom-0 rounded-full bg-white"
                        style={{ height: `${muted ? 0 : volume}%` }}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      style={{ bottom: `${muted ? 0 : volume}%` }}
                      className="pointer-events-none absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white shadow-sm shadow-black/60"
                    />
                  </div>
                  <span className="text-[10px] tabular-nums text-neutral-400">
                    {muted ? 0 : volume}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
