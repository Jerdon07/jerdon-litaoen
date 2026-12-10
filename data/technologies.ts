export interface Technology {
  name: string
  color: string
  devicon?: string
}

export const technologies = {
  // Backend
  laravel:    { name: "Laravel",        color: "bg-orange-500/20 text-orange-400", devicon: "devicon-laravel-plain" },
  php:        { name: "PHP",            color: "bg-indigo-500/20 text-indigo-400", devicon: "devicon-php-plain" },
  csharp:     { name: "C#",             color: "bg-violet-500/20 text-violet-400" },
  filament:   { name: "Filament",       color: "bg-amber-500/20 text-amber-400" },
  inertia:    { name: "Inertia",        color: "bg-purple-500/20 text-purple-400", devicon: "devicon-inertiajs-plain" },
  supabase:   { name: "Supabase",       color: "bg-green-500/20 text-green-400",   devicon: "devicon-supabase-plain" },
  dotnet:     { name: "ASP.NET Core",   color: "bg-violet-500/20 text-violet-400",   devicon: "devicon-dotnet-plain" },

  // Databases
  postgresql: { name: "PostgreSQL",     color: "bg-indigo-500/20 text-indigo-400", devicon: "devicon-postgresql-plain" },
  mysql:      { name: "MySQL",          color: "bg-sky-500/20 text-sky-400",       devicon: "devicon-mysql-plain" },
  sqlite:     { name: "SQLite",         color: "bg-blue-500/20 text-blue-400" },

  // Frontend frameworks & languages
  vue:        { name: "Vue",            color: "bg-emerald-500/20 text-emerald-400", devicon: "devicon-vuejs-plain" },
  react:      { name: "React",          color: "bg-cyan-500/20 text-cyan-400",     devicon: "devicon-react-original" },
  alpine:     { name: "Alpine.js",      color: "bg-sky-500/20 text-sky-400" },
  nextjs:     { name: "Next.js",        color: "bg-zinc-500/20 text-zinc-300",     devicon: "devicon-nextjs-plain" },
  typescript: { name: "TypeScript",     color: "bg-blue-500/20 text-blue-400",     devicon: "devicon-typescript-plain" },
  javascript: { name: "JavaScript",     color: "bg-yellow-500/20 text-yellow-400", devicon: "devicon-javascript-plain" },
  blade:      { name: "Blade",          color: "bg-orange-500/20 text-orange-400" },
  html:       { name: "HTML 5",         color: "bg-orange-500/20 text-orange-400", devicon: "devicon-html5-plain" },
  css:        { name: "CSS 3",          color: "bg-blue-500/20 text-blue-400",     devicon: "devicon-css3-plain" },

  // Frontend libraries & UI
  tailwind:   { name: "Tailwind CSS",   color: "bg-sky-500/20 text-sky-400",       devicon: "devicon-tailwindcss-original" },
  shadcn:     { name: "ShadCN UI",      color: "bg-zinc-500/20 text-zinc-300" },
  mui:        { name: "MUI",            color: "bg-blue-500/20 text-blue-400",     devicon: "devicon-materialui-plain" },
  daisy:      { name: "Daisy UI",       color: "bg-amber-500/20 text-amber-400", },
  leaflet:    { name: "Leaflet",        color: "bg-lime-500/20 text-lime-400" },
  tanstack:   { name: "TanStack Table", color: "bg-yellow-500/20 text-yellow-400" },
  chartjs:    { name: "Chart JS",       color: "bg-pink-500/20 text-pink-400" },

  // Tooling & workflow
  git:        { name: "Git",            color: "bg-red-500/20 text-red-400",       devicon: "devicon-git-plain" },
  bun:        { name: "Bun",            color: "bg-pink-500/20 text-pink-400",     devicon: "devicon-bun-plain" },
  composer:   { name: "Composer",       color: "bg-stone-500/20 text-stone-300",   devicon: "devicon-composer-plain" },
  postman:    { name: "Postman",        color: "bg-amber-500/20 text-amber-400",   devicon: "devicon-postman-plain" },
  pest:       { name: "Pest",           color: "bg-teal-500/20 text-teal-400" },
  figma:      { name: "Figma",          color: "bg-fuchsia-500/20 text-fuchsia-400", devicon: "devicon-figma-plain" },
} as const satisfies Record<string, Technology>

export type TechKey = keyof typeof technologies

export type IconTechKey = {
  [K in TechKey]: (typeof technologies)[K] extends { devicon: string } ? K : never
}[TechKey]

export function getTech(key: TechKey): Technology {
  return technologies[key]
}