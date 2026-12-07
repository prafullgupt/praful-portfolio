import Image from "next/image"
import type { ProjectItem } from "@/lib/projects-data"

interface ProjectLogoProps {
  project: Pick<ProjectItem, "name" | "logo" | "logoVariant">
  size?: "xs" | "sm" | "md" | "lg"
  className?: string
}

const SIZE_MAP: Record<
  NonNullable<ProjectLogoProps["size"]>,
  { box: string; px: number; padding: string }
> = {
  xs: { box: "w-7 h-7 rounded-lg", px: 28, padding: "p-0.5" },
  sm: { box: "w-11 h-11 rounded-xl", px: 44, padding: "p-1" },
  md: { box: "w-12 h-12 sm:w-14 sm:h-14 rounded-2xl", px: 56, padding: "p-1.5" },
  lg: { box: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl", px: 64, padding: "p-1.5" },
}

export default function ProjectLogo({
  project,
  size = "md",
  className = "",
}: ProjectLogoProps) {
  const { box, px, padding } = SIZE_MAP[size]
  const isContained = project.logoVariant === "contained"

  return (
    <div
      className={`${box} relative overflow-hidden flex-shrink-0 flex items-center justify-center shadow-lg ${
        isContained
          ? `bg-white ${padding} ring-1 ring-slate-200/80 dark:ring-white/25`
          : "bg-slate-900/20 ring-1 ring-white/35"
      } ${className}`}
    >
      <Image
        src={project.logo}
        width={px}
        height={px}
        alt={`${project.name} logo`}
        className={
          isContained
            ? "w-full h-full object-contain"
            : "w-full h-full object-cover scale-[1.03]"
        }
      />
    </div>
  )
}
