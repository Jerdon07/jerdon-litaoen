import { TechKey } from "@/data/technologies"
import { Server, MonitorSmartphone, Workflow, LucideIcon } from "lucide-react"

export const LEVELS = ["learning", "proficient", "advanced"] as const
export type Level = (typeof LEVELS)[number]

export interface ToolEntry {
    tech: TechKey
    level: Level
}

export interface ToolGroup {
    id: number
    title: string
    icon: LucideIcon
    tools: ToolEntry[]
}

export const tools: ToolGroup[] = [
    {
        id: 1,
        title: "Backend",
        icon: Server,
        tools: [
            { tech: "laravel", level: "proficient" },
            { tech: "nextjs", level: "learning" },
            { tech: "supabase", level: "learning" },
            { tech: "dotnet", level: "learning" },
        ],
    }, {
        id: 2,
        title: "Frontend",
        icon: MonitorSmartphone,
        tools: [
            { tech: "vue", level: "proficient" },
            { tech: "react", level: "proficient" },
            { tech: "inertia", level: "proficient" },
            { tech: "typescript", level: "proficient" },
            { tech: "tailwind", level: "proficient" },
        ],
    }, {
        id: 3,
        title: "Workflows",
        icon: Workflow,
        tools: [
            { tech: "git", level: "proficient" },
            { tech: "bun", level: "learning" },
            { tech: "composer", level: "proficient" },
            { tech: "postman", level: "learning" },
            { tech: "pest", level: "proficient" },
        ],
    }
]