import { TechKey } from "./technologies"

export interface ProjectProps {
    id: number
    title: string
    subtitle: string
    description: string
    type: "Fundamental Project" | "Capstone Project" | "Personal Project" | "Internship Project"
    year: number
    thumbnail: string
    images?: string[]
    tech: TechKey[]
    mission: string
    role: string[]
    timeline: string
    link?: string
    github?: string
    features: {
        title: string
        description: string
        icon: string
    }[]
    results?: {
        title: string
        description: string
        icon: string
    }[]
    takeaways?: {
        title: string
        description: string
        icon: string
    }[]
}

export const projects: ProjectProps[] = [
    {
        id: 1,
        title: 'Glazier',
        subtitle: 'Doughnut Shop Management System',
        description: "Manage your doughnut shop's products, ingredients, and recipes in one place. Owners maintain the catalog and ingredient costs, while customers browse available products and get notified when new ones are added.",
        type: 'Fundamental Project',
        year: 2026,
        thumbnail: '/glazier/thumbnail.png',
        tech: ["laravel", "php", "tailwind", "daisy", "alpine", "pest", "sqlite"],
        mission: "Keep products, ingredients, and recipes in one clear place so every batch stays consistent. Built as a hands-on way to master Laravel and Eloquent fundamentals without leaning on AI to write the core logic.",
        role: ['Full-Stack Developer'],
        timeline: '3 Weeks Learning Project',
        link: 'https://github.com/Jerdon07/glazier',
        features: [
            {
                title: 'Product Management',
                description: 'Create, update, and delete doughnut products with a name, description, price, availability toggle, and image upload. Listings are paginated, and each product has a detail page showing its full recipe.',
                icon: 'Donut'
            }, {
                title: 'Ingredient Tracking',
                description: 'Owners maintain the ingredient list with a unit of measurement (tsp, tbsp, cup, g, kg, ml) and cost per unit. Units are backed by a PHP enum so only valid values get stored.',
                icon: 'Wheat'
            }, {
                title: 'Recipe Builder',
                description: 'Attach multiple ingredients to a product and define the quantity each one requires. Recipes act as the pivot between products and ingredients and are editable from the product page.',
                icon: 'ChefHat'
            }, {
                title: 'Roles & Notifications',
                description: 'Owner and customer roles, enforced with gates, policies, and middleware, control who can manage data. Customers receive queued in-app notifications when the owner publishes a new product.',
                icon: 'BellRing'
            }
        ],
    },

]