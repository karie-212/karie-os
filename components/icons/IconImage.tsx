import Image from "next/image";
import { cn } from "@/lib/cn";

interface IconImageProps {
  src: string;
  alt: string;
  sizes?: string;
  padding?: string;
  scale?: number;
  className?: string;
}

export function IconImage({
  src,
  alt,
  sizes = "80px",
  padding,
  scale = 1,
  className,
}: IconImageProps) {
  return (
    <div
      className={cn("h-full w-full overflow-hidden", className)}
      style={padding ? { padding } : undefined}
    >
      <div className="relative h-full w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          draggable={false}
          className="object-contain"
          style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
        />
      </div>
    </div>
  );
}
