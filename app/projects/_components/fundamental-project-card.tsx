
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
        <Card className="relative mx-auto flex h-full w-full flex-col overflow-visible rounded border pt-0">

            {/* Image */}
            <div className="relative aspect-video shrink-0">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="rounded-t-lg object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/25" />

                <Badge className="absolute -right-3 bottom-2 z-10 bg-primary px-2 py-1 shadow-sm">
                    {project.title}
                </Badge>
            </div>

            {/* Content */}
            <CardHeader className="flex flex-1 flex-col">
                <CardTitle className="flex min-h-16 flex-wrap content-start items-start justify-start gap-2 text-md">
                    {project.technologies.map((tech) => (
                        <TechBadge key={tech} tech={tech} />
                    ))}
                </CardTitle>

                <CardDescription className="line-clamp-4 min-h-20">
                    {project.description}
                </CardDescription>
            </CardHeader>
        </Card>
    </FundamentalProjectModal>
)
