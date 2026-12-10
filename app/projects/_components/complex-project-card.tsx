
import { Badge } from "@/components/ui/badge"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ComplexProjectProps } from "@/data/projects/complex-projects"
import {
    CircleCheckBig,
    CircleDashed,
    Ghost,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export const ComplexProjectCard = ({
    project,
}: {
    project: ComplexProjectProps
}) => (
    <Link
        href={`/projects/${project.id}`}
        className="block h-full rounded shadow"
    >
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
                    {project.category}
                </Badge>
            </div>

            {/* Content */}
            <CardHeader className="flex flex-1 flex-col">

                <CardTitle className="flex min-h-16 w-full items-start justify-between gap-2">
                    <span className="flex min-w-0 flex-1 items-center gap-2">
                        <span className="line-clamp-2">
                            {project.title}
                        </span>

                        {project.status === "in-progress" ? (
                            <CircleDashed className="size-4 shrink-0" />
                        ) : project.status === "completed" ? (
                            <CircleCheckBig className="size-4 shrink-0" />
                        ) : (
                            <Ghost className="size-4 shrink-0" />
                        )}
                    </span>

                    <Badge variant="secondary" className="shrink-0">
                        {project.role}
                    </Badge>
                </CardTitle>

                <CardDescription className="min-h-20 line-clamp-4">
                    {project.description}
                </CardDescription>

            </CardHeader>
        </Card>
    </Link>
)
