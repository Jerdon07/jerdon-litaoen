import { CertificateProps, certificates } from "./certificates";
import { contact, ContactProps } from "./contact";
import { GeToKnowMeProps, myLife } from "./get-to-know-me";
import { ToolGroup, tools } from "./tools";
import { timelineData, TimelineProps } from "./timeline";

export interface AboutSectionProps {
    title: string
    content: Array<GeToKnowMeProps | TimelineProps | CertificateProps | ToolGroup | ContactProps>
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