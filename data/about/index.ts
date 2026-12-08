import { certificates } from "./certificates";
import { contact } from "./contact";
import { myLife } from "./get-to-know-me";
import { ToolProps, tools } from "./tools";
import { timelineData } from "./timeline";

export interface AboutSectionProps {
    title: string
    content: any
}

export const sections: AboutSectionProps[] = [
    {
        title: "Get to Know Me",
        content: myLife,
    }, {
        title: "Achievements and Progress",
        content: timelineData,
    }, {
        title: "Certificates",
        content: certificates,
    }, {
        title: "Tech Tools",
        content: tools,
    }, {
        title: "Contact Me",
        content: contact
    }
]