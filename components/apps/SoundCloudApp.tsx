"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { SoundCloudImageIcon } from "@/components/icons/AppIcons";
import { SOCIAL, SOUNDCLOUD_URL } from "@/config/content";

const SOUNDCLOUD_EMBED_URL = `https://w.soundcloud.com/player/?${new URLSearchParams({
  url: SOUNDCLOUD_URL,
  color: "#ff5500",
  auto_play: "false",
  hide_related: "true",
  show_comments: "false",
  show_user: "true",
  show_reposts: "false",
  show_teaser: "false",
  visual: "false",
}).toString()}`;

export function SoundCloudApp() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-full flex-col bg-[#141417] text-neutral-200">
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#18181c] px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="h-5 w-5 shrink-0">
            <SoundCloudImageIcon />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-neutral-100">
              SoundCloud Playlist
            </p>
            <p className="truncate text-[11px] text-neutral-400">
              @{SOCIAL.soundcloud}
            </p>
          </div>
        </div>

        <a
          href={SOUNDCLOUD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-neutral-200 transition hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5500]"
        >
          <span>Open</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative min-h-0 flex-1 bg-[#141417]">
        {!loaded && (
          <div
            role="status"
            aria-busy="true"
            aria-label="Loading SoundCloud player"
            className="absolute inset-0 flex flex-col gap-3 p-4"
          >
            <div className="h-28 animate-pulse rounded-lg bg-white/[0.06]" />
            <div className="space-y-2">
              <div className="h-9 animate-pulse rounded-md bg-white/[0.04]" />
              <div className="h-9 animate-pulse rounded-md bg-white/[0.04]" />
              <div className="h-9 animate-pulse rounded-md bg-white/[0.04]" />
              <div className="h-9 animate-pulse rounded-md bg-white/[0.04]" />
            </div>
          </div>
        )}

        <iframe
          title="SoundCloud playlist player"
          src={SOUNDCLOUD_EMBED_URL}
          allow="autoplay"
          onLoad={() => setLoaded(true)}
          className="h-full w-full border-0"
        />
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#14171d] px-3 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5 text-[#ff7733]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
          SoundCloud
        </span>
        <span>@{SOCIAL.soundcloud}</span>
      </div>
    </div>
  );
}
