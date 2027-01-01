export interface CaseStudyData {
  name: string;
  description: string;
  media: string;
  mediaDimensions?: { width: number; height: number };
  href: string;
  websiteUrl: string;
}

export const DEFAULT_MEDIA_DIMENSIONS = { width: 1200, height: 675 };

export const caseStudies: CaseStudyData[] = [
  {
    name: "BeautyFloor",
    description: "Магазин напольных покрытий с выручкой 1,000,000₽",
    media: "web/bfloor.png",
    href: "/beautyfloor/",
    websiteUrl: "https://bfloor.ru",
  },
  {
    name: "Venus Construction Group",
    description: "Реновация домов и участков в Онтарио, Канаде",
    media: "web/venus.mp4",
    mediaDimensions: { width: 1075, height: 720 },
    href: "/venus/",
    websiteUrl: "https://www.venusconstructiongroup.ca/",
  },
];
