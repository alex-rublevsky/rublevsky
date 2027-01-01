export interface CaseStudyData {
  name: string;
  description: string;
  media: string;
  mediaDimensions?: { width: number; height: number };
  href: string;
  websiteUrl: string;
  notes?: string[];
  stack?: string[];
  timeline?: string;
}

export const DEFAULT_MEDIA_DIMENSIONS = { width: 1200, height: 675 };

export const caseStudies: CaseStudyData[] = [
  {
    name: "BeautyFloor",
    description: "Магазин напольных покрытий с выручкой 1,000,000₽",
    media: "web/bfloor.png",
    href: "/beautyfloor/",
    websiteUrl: "https://bfloor.ru/",
    notes: [
      "Произвёл реновацию сайта переписав его на фреймворке Astro",
      "Съёмка, дизайн и написание контента",
    ],
    stack: ["Astro JS", "Typescript", "Timeweb Cloud", "Drizzle", "Turso"],
    timeline: "Обновлялось в Январе 2027",
  },
  {
    name: "Venus Construction Group",
    description: "Реновация домов и участков в Онтарио, Канаде",
    media: "web/venus.mp4",
    mediaDimensions: { width: 1075, height: 720 },
    href: "/venus/",
    websiteUrl: "https://venusconstructiongroup.ca/",
    notes: [
      "Занимался дизайном и разработкой сайта",
      "Производил обработку контента в фотошопе",
    ],
    stack: ["Astro JS", "Typescript", "Cloudflare Pages"],
  },
];
