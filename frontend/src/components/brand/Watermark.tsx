import Image from "next/image"

export function Watermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center select-none"
    >
      <Image
        src="/tervina-logo.png"
        alt=""
        width={420}
        height={450}
        className="w-[min(60vw,420px)] h-auto opacity-[0.06]"
      />
    </div>
  )
}
