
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
import { ComplexProjectProps } from "@/data/projects/complex-projects"
import { SiGithub } from "@icons-pack/react-simple-icons"
import {
    CircleCheckBig,
    CircleDashed,
    Ghost,
    ExternalLink,
} from "lucide-react"
import Image from "next/image"
import { ReactNode } from "react"

interface ComplexProjectModalProps {
    project: ComplexProjectProps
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

export const ComplexProjectModal = ({
    project,
    children,
}: ComplexProjectModalProps) => {
    const status = statusConfig[project.status]
    const StatusIcon = status.icon

    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>

            <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
                {/* Header */}
                <DialogHeader>
                    <DialogTitle className="text-2xl">
                        {project.title}
                    </DialogTitle>
                </DialogHeader>

                {/* Project Information */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-muted-foreground">
                            Development Role
                        </h4>
                        <p className="text-sm">{project.role}</p>
                    </div>

                    {project.completedAt && (
                        <div className="space-y-1">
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
                        </div>
                    )}
                </section>

                {/* Technologies */}
                <section className="space-y-3">
                    <h3 className="font-semibold">Technologies Used</h3>

                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <TechBadge key={tech} tech={tech} />
                        ))}
                    </div>
                </section>

                {/* Features */}
                <section className="space-y-4">
                    <h3 className="font-semibold">Key Features</h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {project.features.map((feature, index) => (
                            <div
                                key={`${feature.title}-${index}`}
                                className="space-y-2"
                            >
                                {feature.image && (
                                    <div className="relative aspect-video overflow-hidden rounded-lg border">
                                        <Image
                                            src={feature.image}
                                            alt={feature.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                )}

                                <p className="text-sm font-medium">
                                    {feature.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* External Links */}
                {(project.repositoryUrl || project.liveUrl) && (
                    <section className="flex flex-wrap gap-3 border-t pt-4">
                        {project.repositoryUrl && (
                            <a
                                href={project.repositoryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
                            >
                                <SiGithub className="size-4" />
                                Repository
                                <ExternalLink className="size-3" />
                            </a>
                        )}

                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-accent"
                            >
                                Live Demo
                                <ExternalLink className="size-3" />
                            </a>
                        )}
                    </section>
                )}
            </DialogContent>
        </Dialog>
    )
}
