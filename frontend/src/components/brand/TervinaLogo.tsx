import Image from "next/image"

type TervinaLogoProps = {
  width: number
  className?: string
  priority?: boolean
}

const RATIO = 275 / 257

export function TervinaLogo({ width, className, priority }: TervinaLogoProps) {
  return (
    <Image
      src="/tervina-logo.png"
      alt="Tervina Nursing"
      width={width}
      height={Math.round(width * RATIO)}
      className={className}
      priority={priority}
    />
  )
}
