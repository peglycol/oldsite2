import { TagEnum } from "../constants";

const experiences = [
  {
    image: `${import.meta.env.BASE_URL}images/placeholder.png`,
    company: "Company A",
    title: "Role Title",
    location: "Online",
    startDate: "2025-09-10",
    endDate: "",
    description: "",
    bulletList: [],
    tags: [TagEnum.LATEX],
  },
  {
    image: `${import.meta.env.BASE_URL}images/placeholder.png`,
    company: "Company B",
    title: "Role Title",
    location: "City, State",
    startDate: "2025-03-13",
    endDate: "",
    description: "Lorem ipsum dolor sit amet.",
    bulletList: [
      "Developed main website (https://example.com/) by addressing GitHub issues.",
    ],
    tags: [TagEnum.REACT],
  },
];

export default experiences;
