
import { TechBadge } from "@/components/tech-badge"
import { Badge } from "@/components/ui/badge"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { FundamentalProjectProps } from "@/data/projects/fundamental-projects"
import Image from "next/image"
import { FundamentalProjectModal } from "./fundamental-project-modal"

export const FundamentalProjectCard = ({
    project,
}: {
    project: FundamentalProjectProps
}) => (
    <FundamentalProjectModal project={project} >
        <Card className="relative mx-auto flex h-full w-full flex-col overflow-visible rounded border py-0">

            {/* Image */}
            <div className="relative aspect-video shrink-0">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="rounded-lg object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/25" />

                <Badge className="absolute -left-3 top-6 z-10 bg-primary px-2 py-1 shadow-sm">
                    {project.title}
                </Badge>
            </div>
        </Card>
    </FundamentalProjectModal>
)
