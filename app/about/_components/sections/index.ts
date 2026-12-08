import type { ComponentType } from "react"
import { Certificates } from "./certificates"
import { Contact } from "./contact"
import { GetToKnowMe } from "./get-to-know-me"
import { Timeline } from "./timeline"
import { Tools } from "./tools"

export interface AboutSection {
    slug: string
    title: string
    Component: ComponentType
}

export const aboutSections: AboutSection[] = [
    { slug: "get-to-know-me", title: "Get to Know Me",            Component: GetToKnowMe },
    { slug: "achievements",   title: "Achievements and Progress", Component: Timeline },
    { slug: "certificates",   title: "Certificates",              Component: Certificates },
    { slug: "tools",          title: "Tech Tools",                Component: Tools },
    { slug: "contact",        title: "Contact Me",                Component: Contact },
]