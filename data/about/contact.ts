import { Mail, type LucideIcon } from "lucide-react"

export type ContactIcon =
    | { kind: "devicon"; className: string }
    | { kind: "lucide"; Icon: LucideIcon }

export interface ContactLink {
    platform: string
    href: string
    icon: ContactIcon
}

export const contact: ContactLink[] = [
    {
        platform: "GitHub",
        href: "https://github.com/Jerdon07",
        icon: { kind: "devicon", className: "devicon-github-original" },
    }, {
        platform: "Email",
        href: "mailto:jdlitaoen@gmail.com",
        icon: { kind: "lucide", Icon: Mail },
    }, {
        platform: "LinkedIn",
        href: "https://www.linkedin.com/in/jerdon-litaoen/",
        icon: { kind: "devicon", className: "devicon-linkedin-plain" },
    },
]