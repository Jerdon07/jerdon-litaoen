import type { Metadata } from "next"
import { AboutNav } from "./_components/about-nav"
import { aboutSections } from "./_components/sections"

export const metadata: Metadata = {
    title: "About",
    description: "Background, certificates, tools and contact details of Jerdon Litaoen.",
}

export default function About() {
    const navItems = aboutSections.map(({ slug, title }) => ({ slug, title }))

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
            <AboutNav items={navItems} />

            <div className="lg:order-1 lg:col-span-9">
                {aboutSections.map(({ slug, title, Component }) => (
                    <section
                        key={slug}
                        id={slug}
                        aria-labelledby={`${slug}-heading`}
                        className="scroll-mt-24 py-3"
                    >
                        <h2 id={`${slug}-heading`} className="text-3xl font-bold sm:text-4xl">
                            {title}
                        </h2>

                        <div className="pl-2 sm:pl-4">
                            <Component />
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}