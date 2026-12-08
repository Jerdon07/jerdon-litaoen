import { getTech, IconTechKey } from "@/data/technologies"
import { cn } from "@/lib/utils"

interface TechIconProps {
    tech: IconTechKey
    colored?: boolean
    className?: string
}

export function TechIcon({ tech, colored = true, className }: TechIconProps) {
    const { name, devicon } = getTech(tech)

    return (
        <i
            role="img"
            aria-label={name}
            title={name}
            className={cn(devicon, colored && "colored", className)}
        />
    )
}