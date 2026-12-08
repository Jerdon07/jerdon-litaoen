import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TechBadge } from "@/components/tech-badge"
import { toolGroups, type Level } from "@/data/about/tools"

const levelStyles: Record<Level, string> = {
    learning:   "border border-dashed border-current",
    proficient: "",
    advanced:   "border border-current",
}

export function Tools() {
    return (
        <div className="space-y-4 py-6">
            <p className="text-sm text-muted-foreground">Dashed outline = still learning.</p>

            {toolGroups.map(({ title, description, icon: Icon, tools }) => (
                <Card key={title}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <Icon className="size-5 shrink-0" />
                            {title}
                        </CardTitle>
                        <CardDescription>{description}</CardDescription>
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