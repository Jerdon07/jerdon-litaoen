"use client"

import { useEffect, useRef } from "react"
import { useActiveSection } from "@/hooks/use-active-section"
import { cn } from "@/lib/utils"

export interface AboutNavItem {
    slug: string
    title: string
}

interface AboutNavProps {
    items: AboutNavItem[]
}

export function AboutNav({ items }: AboutNavProps) {
    const activeSlug = useActiveSection(items.map((item) => item.slug))
    const mobileNavRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const nav = mobileNavRef.current
        const pill = nav?.querySelector<HTMLElement>('[aria-current="location"]')
        if (!nav || !pill) return

        nav.scrollTo({
            left: pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2,
            behavior: "smooth",
        })
    }, [activeSlug])

    return (
        <>
            {/* Mobile: sticky pill bar */}
            <nav
                ref={mobileNavRef}
                aria-label="About sections"
                className="lg:hidden sticky top-0 z-10 mb-8 flex gap-2 overflow-x-auto border-b bg-background/80 px-1 py-3 backdrop-blur-sm"
            >
                {items.map(({ slug, title }) => {
                    const isActive = activeSlug === slug

                    return (
                        <a
                            key={slug}
                            href={`#${slug}`}
                            aria-current={isActive ? "location" : undefined}
                            className={cn(
                                "shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors duration-200",
                                isActive
                                    ? "bg-primary font-semibold text-primary-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            {title}
                        </a>
                    )
                })}
            </nav>

            {/* Desktop: sticky sidebar, placed in the right grid column via order */}
            <aside className="hidden border-l border-primary pl-6 lg:order-2 lg:col-span-3 lg:block lg:sticky lg:top-24">
                <nav aria-label="About sections" className="space-y-1">
                    {items.map(({ slug, title }) => {
                        const isActive = activeSlug === slug

                        return (
                            <a
                                key={slug}
                                href={`#${slug}`}
                                aria-current={isActive ? "location" : undefined}
                                className={cn(
                                    "flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors duration-200",
                                    isActive
                                        ? "font-semibold text-foreground"
                                        : "text-muted-foreground/40 hover:text-muted-foreground",
                                )}
                            >
                                <span
                                    className={cn(
                                        "h-3 w-0.5 rounded-full transition-colors duration-200",
                                        isActive ? "bg-primary" : "bg-transparent",
                                    )}
                                />
                                {title}
                            </a>
                        )
                    })}
                </nav>
            </aside>
        </>
    )
}