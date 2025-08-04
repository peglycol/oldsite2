import { CategoryEnum, TagEnum } from "../constants";
import WebsiteV1 from "../components/project_descriptions/WebsiteV1";
const projects = [
  {
    image: "/images/website-v1.png",
    title: "Personal Website V1",
    summary: "An old website.",
    DescriptionComponent: WebsiteV1,
    dateEnded: "2024-12-01",
    category: CategoryEnum.WEBAPP,
    tags: [TagEnum.HTML, TagEnum.CSS, TagEnum.JAVASCRIPT],
  },
];

export default projects;
