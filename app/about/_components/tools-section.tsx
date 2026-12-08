import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TechBadge } from "@/components/tech-badge"
import { Level, ToolGroup } from "@/data/about/tools"

const levelStyles: Record<Level, string> = {
    learning:   "border border-dashed border-current",
    proficient: "",
    advanced:   "border border-current",
}

interface ToolsSectionProps {
    groups: ToolGroup[]
}

export function ToolsSection({ groups }: ToolsSectionProps) {
    return (
        <div className="space-y-4 py-6">
            {groups.map(({ id, title, icon: Icon, tools }) => (
                <Card key={id}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <Icon className="size-5 shrink-0" />
                            {title}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="flex flex-wrap gap-2">
                        {tools.map(({ tech, level }) => (
                            <TechBadge
                                key={tech}
                                tech={tech}
                                title={level}
                                className={levelStyles[level]}
                            />
                        ))}
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}