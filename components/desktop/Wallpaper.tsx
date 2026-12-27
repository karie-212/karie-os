import Image from "next/image";

export function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#111113]">
      <Image
        src="/bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  );
}
