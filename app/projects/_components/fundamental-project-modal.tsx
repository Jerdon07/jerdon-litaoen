
import { TechBadge } from "@/components/tech-badge"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { FundamentalProjectProps } from "@/data/projects/fundamental-projects"
import { SiGithub } from "@icons-pack/react-simple-icons"
import {
    CircleCheckBig,
    ExternalLink,
} from "lucide-react"
import { ReactNode } from "react"

interface FundamentalProjectModalProps {
    project: FundamentalProjectProps
    children: ReactNode
}

export const FundamentalProjectModal = ({
    project,
    children,
}: FundamentalProjectModalProps) => (
    <Dialog>
        <DialogTrigger asChild>
            {children}
        </DialogTrigger>

        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
            {/* Header */}
            <DialogHeader>
                <DialogTitle className="text-2xl">
                    {project.title}
                </DialogTitle>
            </DialogHeader>

            <div className="-mx-4 space-y-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">

                {/* Project Information */}
                <section>
                    <p>
                        {project.description}{" "}
                        {project.completedAt &&
                            `Completed at ${new Date(`${project.completedAt}T00:00:00`).toLocaleDateString(
                            "en-US",
                            {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            }
                            )}`}
                        </p>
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
            </div>
        </DialogContent>
    </Dialog>
)