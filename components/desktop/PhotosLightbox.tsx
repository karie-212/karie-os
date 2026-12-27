"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ImageIcon, X } from "lucide-react";
import { PROJECTS } from "@/config/content";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { cn } from "@/lib/cn";
import { WINDOW_SPRING } from "@/lib/constants";
import { useWindowManager } from "@/providers/window-manager";

export function PhotosLightbox() {
  const { photosOpen, closePhotos, activeMenu, contextMenu } = useWindowManager();

  useEscapeKey(
    photosOpen && activeMenu === null && contextMenu === null,
    closePhotos
  );

  return (
    <AnimatePresence>
      {photosOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={closePhotos}
        >
          <motion.div
            role="dialog"
            aria-label="Photos - Recent Work"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={WINDOW_SPRING}
            onClick={(event) => event.stopPropagation()}
            className="w-[min(760px,90vw)] rounded-2xl border border-black/10 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-neutral-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                Photos - Recent Work
              </h2>
              <button
                onClick={closePhotos}
                aria-label="Close"
                className="rounded-full p-1 text-neutral-400 transition hover:bg-black/5 hover:text-neutral-700 dark:hover:bg-white/10 dark:hover:text-neutral-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {PROJECTS.length === 0 ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-black/10 px-6 py-12 text-center dark:border-white/10"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black/[0.04] text-neutral-400 dark:bg-white/[0.06] dark:text-neutral-500">
                  <ImageIcon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <p className="mt-3 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                  No project previews yet
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  Screenshots and project snapshots will appear here once added.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="overflow-hidden rounded-xl border border-black/5 dark:border-white/10"
                  >
                    <div className={cn("h-24 w-full bg-gradient-to-br", project.gradient)} />
                    <div className="bg-white p-2 dark:bg-neutral-800">
                      <p className="truncate text-[12px] font-medium text-neutral-800 dark:text-neutral-100">
                        {project.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
