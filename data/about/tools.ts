import { Server, MonitorSmartphone, Workflow, type LucideIcon } from "lucide-react"
import type { TechKey } from "@/data/technologies"

export const LEVELS = ["learning", "proficient", "advanced"] as const
export type Level = (typeof LEVELS)[number]

export interface ToolEntry {
    tech: TechKey
    level: Level
}

export interface ToolGroup {
    title: string
    description: string
    icon: LucideIcon
    tools: ToolEntry[]
}

export const toolGroups: ToolGroup[] = [
    {
        title: "Backend & Core Architecture",
        description: "Building structured server-side logic, ensuring data integrity, and applying clean architectural patterns to keep systems maintainable.",
        icon: Server,
        tools: [
            { tech: "php",      level: "advanced" },
            { tech: "csharp",   level: "proficient" },
            { tech: "laravel",  level: "proficient" },
            { tech: "dotnet",   level: "learning" },
            { tech: "nextjs",   level: "learning" },
            { tech: "supabase", level: "learning" },
        ],
    }, {
        title: "Frontend & Reactive UI",
        description: "Developing responsive, component-driven user interfaces and managing application state across single-page architectures.",
        icon: MonitorSmartphone,
        tools: [
            { tech: "javascript", level: "proficient" },
            { tech: "typescript", level: "proficient" },
            { tech: "react",      level: "proficient" },
            { tech: "vue",        level: "proficient" },
            { tech: "inertia",    level: "proficient" },
            { tech: "tailwind",   level: "proficient" },
        ],
    }, {
        title: "Tooling & Workflow",
        description: "Optimizing the local development environment for quick iterations using lightweight tools, version control, and testing frameworks.",
        icon: Workflow,
        tools: [
            { tech: "git",      level: "proficient" },
            { tech: "composer", level: "proficient" },
            { tech: "pest",     level: "proficient" },
            { tech: "bun",      level: "learning" },
            { tech: "postman",  level: "learning" },
        ],
    },
]