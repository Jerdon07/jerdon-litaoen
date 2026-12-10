import { TechKey } from '../technologies'

export interface ComplexProjectProps {
    id: number
    title: string
    description: string
    image: string
    category: string
    technologies: TechKey[]
    role: string
    features: {
        title: string
        image?: string
    }[]
    repositoryUrl?: string
    liveUrl?: string
    status: 'completed' | 'in-progress' | 'archived'
    completedAt?: string
}

export const complexProjects: ComplexProjectProps[] = [{
    id: 1,
    title: 'Hrvst',
    description: 'Vegetable scheduling and analytics for La Trinidad Vegetable Trading Post farmers and dealers.',
    image: '/projects/hrvst/thumbnail.png',
    category: 'Vegetable Scheduling & Analytics',
    technologies: ['laravel', 'vue', 'inertia', 'postgresql', 'tailwind', 'leaflet', 'tanstack', 'chartjs', 'postman', 'shadcn'],
    role: 'Full-stack developer',
    features: [{
        title: 'Symmetrical Unified Marketplace',
        image: '/projects/hrvst/symmetrical-unified-marketplace.png'
    }, {
        title: 'Rolling Yield Forecasts',
        image: '/projects/hrvst/rolling-yield-forecasts.png'
    }, {
        title: 'Geospatial Farmer Clustering',
        image: '/projects/hrvst/geospatial-farmer-clustering.png'
    }, {
        title: 'Push & Database Notifications',
        image: '/projects/hrvst/push-database-notifications.png'
    }],
    repositoryUrl: 'https://github.com/Jerdon07/hrvst',
    status: 'completed',
    completedAt: '2026-10-27'
}, {
    id: 2,
    title: 'Cached',
    description: 'Business management application built to help organizations efficiently manage products, inventory, warehouses, purchasing, receiving, sales, and stock movements.',
    image: '/projects/cached/thumbnail.png',
    category: 'Inventory & Warehouse Management System',
    technologies: ['laravel', 'filament', 'postgresql', 'alpine'],
    role: 'Full-stack developer',
    features: [
        { title: 'Inventory & Warehousing' },
        { title: '12+ Roles' },
        { title: 'Purchasing & Sales' },
        { title: 'Reports' }],
    repositoryUrl: 'https://github.com/Jerdon07/cached',
    status: 'in-progress',
}, {
    id: 3,
    title: 'ZircuVia',
    description: 'Circular Tourism Platform for Puerto Princesa City, Palawan, Philippines.',
    image: '/projects/zircuvia/thumbnail.png',
    category: 'Circular Tourism Platform',
    technologies: ['nextjs', 'react', 'mui', 'leaflet', 'tailwind'],
    role: 'Frontend & QA Intern',
    features: [
        { title: 'Events & Promos' },
        { title: 'Online Payments' },
        { title: 'Eco-business Discovery' },
        { title: 'Destination Map Locations' },
    ],
    status: 'completed',
    completedAt: '2026-09-11'
}]