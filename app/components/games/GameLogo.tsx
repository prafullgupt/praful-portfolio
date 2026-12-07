import Image from "next/image"
import type { GameItem } from "@/lib/games-data"

interface GameLogoProps {
  game: Pick<GameItem, "name" | "iconImage">
  size?: "xs" | "sm" | "md" | "lg"
  className?: string
}

const SIZE_MAP: Record<
  NonNullable<GameLogoProps["size"]>,
  { box: string; px: number }
> = {
  xs: { box: "w-7 h-7 rounded-lg", px: 28 },
  sm: { box: "w-11 h-11 rounded-xl", px: 44 },
  md: { box: "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl", px: 56 },
  lg: { box: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl", px: 64 },
}

export default function GameLogo({
  game,
  size = "md",
  className = "",
}: GameLogoProps) {
  const { box, px } = SIZE_MAP[size]

  return (
    <div
      className={`${box} relative overflow-hidden flex-shrink-0 flex items-center justify-center bg-slate-900/25 ring-1 ring-white/35 shadow-lg ${className}`}
    >
      <Image
        src={game.iconImage}
        width={px}
        height={px}
        alt={`${game.name} icon`}
        className="w-full h-full object-cover scale-[1.02]"
      />
    </div>
  )
}
