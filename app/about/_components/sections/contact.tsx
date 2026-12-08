import { Button } from "@/components/ui/button"
import { contact } from "@/data/about/contact"
import { cn } from "@/lib/utils"

export function Contact() {
    return (
        <div className="flex flex-wrap gap-2 py-6">
            {contact.map(({ platform, href, icon }) => {
                const linkProps = href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {}

                return (
                    <Button key={platform} asChild variant="link">
                        <a href={href} {...linkProps}>
                            {icon.kind === "devicon" ? (
                                <i className={cn(icon.className, "text-2xl")} aria-hidden="true" />
                            ) : (
                                <icon.Icon className="size-5" aria-hidden="true" />
                            )}
                            {platform}
                        </a>
                    </Button>
                )
            })}
        </div>
    )
}