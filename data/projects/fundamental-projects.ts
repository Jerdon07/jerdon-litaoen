import { TechKey } from "../technologies"

export interface FundamentalProjectProps {
    id: number
    title: string
    description: string
    image: string
    technologies: TechKey[]
    concepts: string[]
    repositoryUrl: string
    status: 'completed' | 'in-progress' | 'archived'
    completedAt?: string
}

export const fundamentalProjects: FundamentalProjectProps[] = [{
    id: 1,
    title: 'Simple Inventory Tracker',
    description: 'Built without frameworks to practice core web fundamentals.',
    image: '/projects/inventry/thumbnail.png',
    technologies: ['php', 'javascript', 'mysql'],
    concepts: [
        'Authentication and authorization',
        'Sessions',
        'RESTful API',
        'JSON request-response',
        'CRUD operations',
        'Request validation',
        'Simple RBAC',
        'hand-written SQL'],
    repositoryUrl: 'https://github.com/Jerdon07/inventry',
    status: 'completed',
    completedAt: '2026-10-22',
}, {
    id: 2,
    title: 'Simple Product Shop',
    description: 'Hands-on way of building without leaning on AI to write the core logic.',
    image: '/projects/glazier/thumbnail.png',
    technologies: ['laravel', 'blade', 'sqlite', 'daisy'],
    concepts: [
        'Eloquent ORM',
        'Database Relationships',
        'In-app notification',
        'Pagination',
    ],
    repositoryUrl: 'https://github.com/Jerdon07/glazier',
    status: 'completed',
    completedAt: '2026-12-07',
}, {
    id: 3,
    title: 'Simple Gamestore API',
    description: 'Learning C# and ASP.NET Core by building API through tutorial.',
    image: '/projects/gamestore/thumbnail.png',
    technologies: ['csharp', 'dotnet', 'sqlite'],
    concepts: [
        'RESTful API',
        'CRUD Operations',
        'Simple Request Validation',
        'Framework Core ORM',
    ],
    repositoryUrl: 'https://github.com/Jerdon07/GameStore',
    status: 'completed',
    completedAt: '2026-12-07',
}]