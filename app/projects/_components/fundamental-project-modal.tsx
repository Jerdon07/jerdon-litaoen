
import { TechBadge } from "@/components/tech-badge"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { FundamentalProjectProps } from "@/data/projects/fundamental-projects"
import { SiGithub } from "@icons-pack/react-simple-icons"
import {
    CircleCheckBig,
    CircleDashed,
    Ghost,
    ExternalLink,
} from "lucide-react"
import Image from "next/image"
import { ReactNode } from "react"

interface FundamentalProjectModalProps {
    project: FundamentalProjectProps
    children: ReactNode
}

const statusConfig = {
    completed: {
        label: "Completed",
        icon: CircleCheckBig,
    },
    "in-progress": {
        label: "In Progress",
        icon: CircleDashed,
    },
    archived: {
        label: "Archived",
        icon: Ghost,
    },
}

export const FundamentalProjectModal = ({
    project,
    children,
}: FundamentalProjectModalProps) => {
    const status = statusConfig[project.status]
    const StatusIcon = status.icon

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>

            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                {/* Header */}
                <DialogHeader>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="gap-1">
                            <StatusIcon className="size-3" />
                            {status.label}
                        </Badge>
                    </div>

                    <DialogTitle className="text-2xl">
                        {project.title}
                    </DialogTitle>

                    <DialogDescription>
                        {project.description}
                    </DialogDescription>
                </DialogHeader>

                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 672px"
                        className="object-cover"
                    />
                </div>

                {/* Project Information */}
                {project.completedAt && (
                    <section className="space-y-1">
                        <h4 className="text-sm font-semibold text-muted-foreground">
                            Completed At
                        </h4>

                        <p className="text-sm">
                            {new Date(
                                `${project.completedAt}T00:00:00`
                            ).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>
                    </section>
                )}

                {/* Technologies */}
                <section className="space-y-3">
                    <h3 className="font-semibold">Technologies Used</h3>

                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <TechBadge key={tech} tech={tech} />
                        ))}
                    </div>
                </section>

                {/* Concepts */}
                <section className="space-y-3">
                    <h3 className="font-semibold">
                        Concepts & Skills Practiced
                    </h3>

                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.concepts.map((concept) => (
                            <li
                                key={concept}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                                <CircleCheckBig className="mt-0.5 size-4 shrink-0 text-primary" />
                                {concept}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Repository */}
                <section className="border-t pt-4">
                    <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
                    >
                        <SiGithub className="size-4" />
                        View Repository
                        <ExternalLink className="size-3" />
                    </a>
                </section>
            </DialogContent>
        </Dialog>
    )
}
