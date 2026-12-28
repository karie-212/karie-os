import { Layers, Mail } from "lucide-react";
import { IconImage } from "./IconImage";
import { SystemIcon } from "./SystemIcon";

export function FolderGlyph() {
  return (
    <IconImage
      src="/folder-icon.png"
      alt="Folder"
      className="drop-shadow-sm"
    />
  );
}

export function ContactIcon() {
  return (
    <SystemIcon
      glyph={<Mail className="h-full w-full" strokeWidth={2} />}
      from="#cdb0ff"
      to="#8a4fe0"
    />
  );
}

export function ProcessIcon() {
  return (
    <SystemIcon
      glyph={<Layers className="h-full w-full" strokeWidth={2} />}
      from="#34d399"
      to="#059669"
    />
  );
}

export function FinderImageIcon() {
  return <IconImage src="/finder-icon.png" alt="Finder" />;
}

export function PhotosImageIcon() {
  return <IconImage src="/photos-icon.webp" alt="Photos" />;
}

export function NotesImageIcon() {
  return <IconImage src="/notes-icon.webp" alt="Notes" scale={1.25} />;
}

export function SafariImageIcon() {
  return <IconImage src="/safari-icon.webp" alt="Safari" />;
}

export function CalendarImageIcon() {
  return <IconImage src="/calendar-icon.webp" alt="Calendar" scale={1.25} />;
}

export function AppStoreImageIcon() {
  return <IconImage src="/app-store-icon.png" alt="App Store" padding="4%" />;
}

export function GitHubImageIcon() {
  return <IconImage src="/github-icon.webp" alt="GitHub" />;
}

export function TrashImageIcon() {
  return <IconImage src="/trash-icon.png" alt="Trash" />;
}

export function SpotifyImageIcon() {
  return <IconImage src="/spotify-icon.png" alt="Spotify" padding="4%" />;
}

export function SoundCloudImageIcon() {
  return <IconImage src="/soundcloud-icon.svg" alt="SoundCloud" />;
}

export function SettingsImageIcon() {
  return <IconImage src="/settings-icon.png" alt="Settings" scale={1.25} />;
}

export function VSCodeImageIcon() {
  return <IconImage src="/vs-code-icon.png" alt="VS Code" padding="10%" />;
}

export function ZedImageIcon() {
  return <IconImage src="/zed-icon.png" alt="Zed" />;
}

export function OrcaImageIcon() {
  return <IconImage src="/orca-icon.png" alt="Orca ADE" />;
}

export function TerminalImageIcon() {
  return <IconImage src="/terminal-icon.svg" alt="Terminal" />;
}

export function DockerImageIcon() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[22%] bg-gradient-to-b from-[#2496ed] to-[#1d63ed] p-[12%] ring-1 ring-white/15">
      <IconImage src="/docker-icon.png" alt="Docker" />
    </div>
  );
}

export function ClaudeImageIcon() {
  return (
    <div className="h-full w-full overflow-hidden rounded-[22%] ring-1 ring-black/15">
      <IconImage src="/claude-icon.png" alt="Claude" />
    </div>
  );
}

export function ForkImageIcon() {
  return <IconImage src="/fork-icon.png" alt="Fork" />;
}

export function TelegramImageIcon() {
  return <IconImage src="/telegram-icon.webp" alt="Telegram" scale={1.25} />;
}

export function TikTokImageIcon() {
  return <IconImage src="/tiktok-icon.svg" alt="TikTok" />;
}

export function InstagramImageIcon() {
  return <IconImage src="/instagram-icon.png" alt="Instagram" />;
}
