import { CategoryEnum, SortEnum, TagEnum } from "../constants";

const projects = [
  {
    image: "https://placehold.co/300x150",
    dateEnded: "2025-03-30",
    category: CategoryEnum.RESEARCH,
    tags: [TagEnum.LATEX],
  },
  {
    image: "/images/website-v1.png",
    title: "Personal Website V1",
    description: "An old website.",
    dateEnded: "2024-12-01",
    category: CategoryEnum.WEBAPP,
    tags: [TagEnum.HTML, TagEnum.CSS, TagEnum.JAVASCRIPT],
  },
];

export default projects;
