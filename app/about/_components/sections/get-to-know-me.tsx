import { getToKnowMeEntries } from "@/data/about/get-to-know-me"

export function GetToKnowMe() {
    return (
        <div>
            {getToKnowMeEntries.map(({ title, content }) => (
                <div key={title} className="py-6 space-y-3">
                    <h3 className="text-xl sm:text-2xl font-semibold">{title}</h3>
                    <p className="pl-4 border-l-2">{content}</p>
                </div>
            ))}
        </div>
    )
}