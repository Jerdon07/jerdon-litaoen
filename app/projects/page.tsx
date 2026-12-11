
import { complexProjects } from "@/data/projects/complex-projects";
import { fundamentalProjects } from "@/data/projects/fundamental-projects";
import { ComplexProjectCard } from "./_components/complex-project-card";
import { FundamentalProjectCard } from "./_components/fundamental-project-card";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
    return (
        <main className="mx-auto w-full max-w-6xl space-y-10 px-4 py-4">

            {/* Complex projects */}
            <section className="space-y-4">
                <h2 className="text-2xl font-semibold">
                    Complex Projects
                </h2>

                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {complexProjects.map((project) => (
                        <ComplexProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
            </section>

            {/* Fundamental projects */}
            <section className="space-y-4">
                <h2 className="text-2xl font-semibold">
                    Fundamental Projects
                    <Badge className="ml-2">(for learning purposes)</Badge>
                </h2>

                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {fundamentalProjects.map((project) => (
                        <FundamentalProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}
