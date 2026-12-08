import type { ComponentProps } from "react"
import { Badge } from "@/components/ui/badge"
import { getTech, type TechKey } from "@/data/technologies"
import { cn } from "@/lib/utils"

interface TechBadgeProps extends Omit<ComponentProps<typeof Badge>, "children"> {
    tech: TechKey
}

export function TechBadge({ tech, className, ...props }: TechBadgeProps) {
    const { name, color } = getTech(tech)

    return (
        <Badge className={cn(color, "px-2 py-1", className)} {...props}>
            {name}
        </Badge>
    )
}