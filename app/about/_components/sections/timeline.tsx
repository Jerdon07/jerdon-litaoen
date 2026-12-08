import { Badge } from "@/components/ui/badge"
import { timeline } from "@/data/about/timeline"

export function Timeline() {
    return (
        <ol className="relative my-6 ml-4 sm:ml-8 space-y-12">
            {timeline.map(({ period, title, content, current }) => (
                <li key={period} className="relative pl-8 sm:pl-12">
                    <div className="absolute -left-10.5 top-0 flex h-10 w-20 items-center justify-center rounded-full bg-muted border text-sm">
                        {period}
                    </div>

                    <div className="mb-3 space-y-3">
                        <h3 className="flex items-center gap-2 text-lg font-bold">
                            {title}
                            {current && <Badge>Current</Badge>}
                        </h3>
                        <p>{content}</p>
                    </div>
                </li>
            ))}
        </ol>
    )
}