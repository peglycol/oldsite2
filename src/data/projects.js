import { CategoryEnum, TagEnum } from "../constants";
import WebsiteV1 from "../components/project_descriptions/WebsiteV1";
import ExampleProject from "../components/project_descriptions/ExampleProject";
const projects = [
  {
    image: `${import.meta.env.BASE_URL}images/website-v1.png`,
    title: "Example Project",
    summary: "Lorem ipsum dolor sit amet.",
    DescriptionComponent: ExampleProject,
    dateEnded: "2026-01-01",
    category: CategoryEnum.WEBAPP,
    tags: [],
  },
  {
    image: `${import.meta.env.BASE_URL}images/website-v1.png`,
    title: "Personal Website V1",
    summary: "An old website.",
    DescriptionComponent: WebsiteV1,
    dateEnded: "2024-12-01",
    category: CategoryEnum.WEBAPP,
    tags: [TagEnum.HTML, TagEnum.CSS, TagEnum.JAVASCRIPT],
  },
];

export default projects;
