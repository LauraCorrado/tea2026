import testHero from "@/assets/images/decorative/testHero.webp";
import testProgetto2 from "@/assets/images/decorative/testProgetto2.webp";
import { workAreaConfig } from "@/data/workAreaConfig";
import type { Work } from "@/types/work";

/* //! STATISTICHE TEMPORANEE */

export const workStats = [
  {
    id: "lorem",
    value: 120,
    suffix: "+",
    label: "Lorem ipsum",
    description: "Dolor sit amet",
  },
  {
    id: "ipsum",
    value: 65,
    suffix: "+",
    label: "Ipsum dolor",
    description: "Consectetur adipiscing",
  },
  {
    id: "dolor",
    value: 30,
    suffix: "+",
    label: "Dolor sit",
    description: "Sed do eiusmod",
  },
  {
    id: "amet",
    value: 18,
    suffix: "+",
    label: "Amet lorem",
    description: "Tempor incididunt",
  },
  {
    id: "elit",
    value: 12,
    suffix: "+",
    label: "Lorem elit",
    description: "Ut labore",
  },
];

/* //! LAVORI TEMPORANEI */

export const works: Work[] = [
  {
    id: "work-1",
    title: "Lorem ipsum dolor sit amet",
    year: 2026,
    areas: ["fruizione-accessibile"],
    client: "Lorem ipsum",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: {
      src: testProgetto2,
      alt: "",
    },
  },
  {
    id: "work-2",
    title: "Consectetur adipiscing elit",
    year: 2025,
    areas: ["imaging-multispettrale", "consulenza-statistica", "edutainment-gamification"], // TODO DA SISTEMARE GRAFICAMENTE SU WORKS.TSX
    client: "Dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    image: {
      src: testHero,
      alt: "",
    },
  },
  {
    id: "work-3",
    title: "Sed do eiusmod tempor",
    year: 2024,
    areas: ["edutainment-gamification"],
    client: "Consectetur lorem",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate.",
    image: {
      src: testProgetto2,
      alt: "",
    },
  },
  {
    id: "work-4",
    title: "Incididunt ut labore",
    year: 2023,
    areas: ["consulenza-statistica"],
    client: "Ipsum dolor",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.",
    image: {
      src: testHero,
      alt: "",
    },
  },
  {
    id: "work-5",
    title: "Ut enim ad minim veniam",
    year: 2022,
    areas: ["fruizione-accessibile"],
    client: "Lorem amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis autem vel eum iure reprehenderit.",
    image: {
      src: testProgetto2,
      alt: "",
    },
  },
  {
    id: "work-6",
    title: "Quis nostrud exercitation",
    year: 2021,
    areas: ["imaging-multispettrale"],
    client: "Dolor ipsum",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas.",
    image: {
      src: testHero,
      alt: "",
    },
  },
  {
    id: "work-7",
    title: "Ullamco laboris nisi",
    year: 2020,
    areas: ["edutainment-gamification"],
    client: "Amet lorem",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque porro quisquam est qui dolorem ipsum.",
    image: {
      src: testProgetto2,
      alt: "",
    },
  },
  {
    id: "work-8",
    title: "Duis aute irure dolor",
    year: 2019,
    areas: ["consulenza-statistica"],
    client: "Ipsum amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At vero eos et accusamus et iusto odio dignissimos.",
    image: {
      src: testHero,
      alt: "",
    },
  },
];

/* //! FILTRI */

export const workAreaOptions = Object.entries(workAreaConfig).map(
  ([value, { label }]) => ({ value, label }),
);

export const workYearOptions = Array.from(
  new Set(works.map((work) => work.year)),
)
  .sort((a, b) => b - a)
  .map((year) => ({
    value: String(year),
    label: String(year),
  }));
