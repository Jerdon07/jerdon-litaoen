import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item"
import { certificates } from "@/data/about/certificates"

export function Certificates() {
    return (
        <div className="space-y-4 py-6">
            {certificates.map(({ title, authority, abbreviation, image, url }) => (
                <Item variant="outline" key={title}>
                    <ItemContent>
                        <ItemTitle>
                            {title}
                            <Badge variant="outline">{abbreviation}</Badge>
                        </ItemTitle>
                        <ItemDescription>{authority}</ItemDescription>
                    </ItemContent>

                    <ItemActions>
                        <Button asChild variant="link">
                            <a href={url} target="_blank" rel="noopener noreferrer">
                                Verify
                            </a>
                        </Button>

                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="secondary">Certificate</Button>
                            </DialogTrigger>

                            {/* aria-describedby={undefined}: tells Radix there is intentionally no description. */}
                            <DialogContent className="sm:max-w-3xl" aria-describedby={undefined}>
                                <DialogTitle className="sr-only">{title}</DialogTitle>
                                <Image
                                    src={image}
                                    alt={`${title} certificate issued by ${authority}`}
                                    width={1600}
                                    height={1200}
                                    sizes="(min-width: 768px) 48rem, 100vw"
                                    className="h-auto w-full"
                                />
                            </DialogContent>
                        </Dialog>
                    </ItemActions>
                </Item>
            ))}
        </div>
    )
}