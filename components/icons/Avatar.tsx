"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

const AVATAR_SRC = "/tran-thai-kiet.jpg";

export function Avatar({ rounded = "rounded-[28%]" }: { rounded?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-400 to-slate-700 font-semibold text-white",
          rounded
        )}
      >
        KR
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", rounded)}>
      <Image
        src={AVATAR_SRC}
        alt="Karie"
        fill
        sizes="96px"
        draggable={false}
        onError={() => setFailed(true)}
        className="object-cover"
      />
    </div>
  );
}
