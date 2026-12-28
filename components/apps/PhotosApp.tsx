"use client";

import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Folder,
  Grid2x2,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { PHOTOS } from "@/config/content";
import { cn } from "@/lib/cn";
import type { PhotoItem } from "@/types/content";

type PhotoSection = "library" | "favorites" | "recents" | "Me" | "Wallpapers";

const LIBRARY_ITEMS: Array<{
  id: PhotoSection;
  label: string;
  icon: typeof ImageIcon;
}> = [
  { id: "library", label: "Library", icon: ImageIcon },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "recents", label: "Recents", icon: Clock },
];

const ALBUM_ITEMS: Array<{
  id: PhotoSection;
  label: string;
}> = [
  { id: "Me", label: "Me" },
  { id: "Wallpapers", label: "Wallpapers" },
];

export function PhotosApp() {
  const [section, setSection] = useState<PhotoSection>("library");
  const [compactGrid, setCompactGrid] = useState(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PHOTOS.map((photo) => [photo.id, Boolean(photo.favorite)]))
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visiblePhotos = useMemo(() => {
    switch (section) {
      case "library":
      case "recents":
        return PHOTOS;
      case "favorites":
        return PHOTOS.filter((photo) => favorites[photo.id]);
      case "Me":
      case "Wallpapers":
        return PHOTOS.filter((photo) => photo.album === section);
    }
  }, [section, favorites]);

  const activePhoto: PhotoItem | null = useMemo(
    () => visiblePhotos.find((photo) => photo.id === selectedId) ?? null,
    [visiblePhotos, selectedId]
  );

  const activeIndex = activePhoto
    ? visiblePhotos.findIndex((photo) => photo.id === activePhoto.id)
    : -1;

  const sectionLabel =
    [...LIBRARY_ITEMS, ...ALBUM_ITEMS].find((item) => item.id === section)
      ?.label ?? "Library";

  const countFor = (id: PhotoSection): number => {
    if (id === "library" || id === "recents") return PHOTOS.length;
    if (id === "favorites") {
      return PHOTOS.filter((photo) => favorites[photo.id]).length;
    }
    return PHOTOS.filter((photo) => photo.album === id).length;
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectSection = (next: PhotoSection) => {
    setSection(next);
    setSelectedId(null);
  };

  const stepPhoto = (delta: number) => {
    if (activeIndex < 0 || visiblePhotos.length < 2) return;
    const nextIndex =
      (activeIndex + delta + visiblePhotos.length) % visiblePhotos.length;
    setSelectedId(visiblePhotos[nextIndex].id);
  };

  return (
    <div className="flex h-full bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <aside className="hidden w-48 shrink-0 flex-col gap-4 border-r border-black/5 bg-black/[0.02] p-3 text-sm sm:flex dark:border-white/5 dark:bg-white/[0.02]">
        <div>
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            Photos
          </p>
          <div className="flex flex-col gap-0.5">
            {LIBRARY_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSection(item.id)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition",
                    active
                      ? "bg-blue-500 text-white"
                      : "text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      active ? "text-white/80" : "text-neutral-400"
                    )}
                  >
                    {countFor(item.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            Albums
          </p>
          <div className="flex flex-col gap-0.5">
            {ALBUM_ITEMS.map((album) => {
              const active = section === album.id;
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => selectSection(album.id)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition",
                    active
                      ? "bg-blue-500 text-white"
                      : "text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Folder className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                    <span className="truncate">{album.label}</span>
                  </span>
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      active ? "text-white/80" : "text-neutral-400"
                    )}
                  >
                    {countFor(album.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between gap-3 border-b border-black/5 px-4 dark:border-white/10">
          {activePhoto ? (
            <>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-neutral-600 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{sectionLabel}</span>
              </button>

              <div className="min-w-0 text-center">
                <p className="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  {activePhoto.title}
                </p>
                <p className="text-[10.5px] text-neutral-400">
                  {activePhoto.album} · {activePhoto.date}
                </p>
              </div>

              <button
                type="button"
                aria-label={
                  favorites[activePhoto.id]
                    ? "Remove from Favorites"
                    : "Add to Favorites"
                }
                onClick={() => toggleFavorite(activePhoto.id)}
                className="rounded-lg p-1.5 transition hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Heart
                  className={cn(
                    "h-4 w-4 transition",
                    favorites[activePhoto.id]
                      ? "fill-rose-500 text-rose-500"
                      : "text-neutral-400"
                  )}
                />
              </button>
            </>
          ) : (
            <>
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="sm:hidden">
                  <select
                    aria-label="Filter Photos album"
                    value={section}
                    onChange={(event) =>
                      selectSection(event.target.value as PhotoSection)
                    }
                    className="rounded-lg border border-black/10 bg-white px-2.5 py-1 text-xs font-medium dark:border-white/10 dark:bg-neutral-800"
                  >
                    {[...LIBRARY_ITEMS, ...ALBUM_ITEMS].map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <h1 className="hidden truncate text-sm font-semibold text-neutral-900 sm:block dark:text-neutral-50">
                  {sectionLabel}
                </h1>
                <span className="text-xs text-neutral-400">
                  {visiblePhotos.length}{" "}
                  {visiblePhotos.length === 1 ? "Photo" : "Photos"}
                </span>
              </div>

              <div className="inline-flex items-center rounded-lg border border-black/10 bg-black/[0.02] p-0.5 dark:border-white/10 dark:bg-white/[0.04]">
                <button
                  type="button"
                  aria-label="Larger thumbnails"
                  aria-pressed={!compactGrid}
                  onClick={() => setCompactGrid(false)}
                  className={cn(
                    "rounded-md p-1 transition",
                    !compactGrid
                      ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white"
                      : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                  )}
                >
                  <Grid2x2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Compact thumbnails"
                  aria-pressed={compactGrid}
                  onClick={() => setCompactGrid(true)}
                  className={cn(
                    "rounded-md p-1 transition",
                    compactGrid
                      ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white"
                      : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </div>

        {activePhoto ? (
          <div className="relative flex min-h-0 flex-1 items-center justify-center bg-neutral-100 p-6 dark:bg-[#111114]">
            <div className="relative h-full w-full">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(min-width: 768px) 640px, 100vw"
                className="rounded-lg object-contain"
              />
            </div>

            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => stepPhoto(-1)}
                  className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/80 text-neutral-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-white/10 dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => stepPhoto(1)}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/80 text-neutral-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-white/10 dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        ) : visiblePhotos.length === 0 ? (
          <div
            role="status"
            className="flex flex-1 flex-col items-center justify-center p-8 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[0.04] text-neutral-400 dark:bg-white/[0.06]">
              <Heart className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <p className="mt-3 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              No photos in {sectionLabel}
            </p>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Mark a photo with the heart icon to pin it here.
            </p>
          </div>
        ) : (
          <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-4">
            <div
              className={cn(
                "grid gap-3",
                compactGrid
                  ? "grid-cols-3 sm:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3"
              )}
            >
              {visiblePhotos.map((photo) => {
                const isFav = Boolean(favorites[photo.id]);
                return (
                  <div
                    key={photo.id}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-black/5 bg-neutral-100 dark:border-white/10 dark:bg-neutral-800"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(photo.id)}
                      className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="240px"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-2.5 pb-2 pt-6 text-left opacity-0 transition group-hover:opacity-100">
                        <span className="block truncate text-xs font-medium text-white">
                          {photo.title}
                        </span>
                        <span className="block text-[10px] text-white/75">
                          {photo.date}
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label={
                        isFav
                          ? `Unfavorite ${photo.title}`
                          : `Favorite ${photo.title}`
                      }
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleFavorite(photo.id);
                      }}
                      className={cn(
                        "absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition",
                        isFav
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      )}
                    >
                      <Heart
                        className={cn(
                          "h-3.5 w-3.5",
                          isFav && "fill-rose-500 text-rose-500"
                        )}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
