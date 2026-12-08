import { useEffect, useState } from "react"

export function useActiveSection(slugs: string[]): string {
    const [activeSlug, setActiveSlug] = useState(slugs[0] ?? "")

    const slugsKey = slugs.join("|")

    useEffect(() => {
        const ids = slugsKey.split("|").filter(Boolean)
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)

        if (elements.length === 0) return

        const visible = new Set<string>()

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target.id)
                    else visible.delete(entry.target.id)
                }

                const current = ids.find((id) => visible.has(id))
                if (current) setActiveSlug(current)
            },
            { rootMargin: "-20% 0px -70% 0px" },
        )

        elements.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [slugsKey])

    return activeSlug
}