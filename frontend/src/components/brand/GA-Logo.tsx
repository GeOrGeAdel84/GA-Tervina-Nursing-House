import Image from "next/image"

type GALogoProps = {
  size: number
  className?: string
}

export function GALogo({ size, className }: GALogoProps) {
  return (
    <Image
      src="/ga-monogram-white.png"
      alt="GA"
      width={size}
      height={size}
      className={className}
      priority
    />
  )
}
