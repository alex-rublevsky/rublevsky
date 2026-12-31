export interface CaseStudyData {
  name: string;
  description: string;
  media: string;
  href: string;
  websiteUrl: string;
}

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
    media: "web/venus.png",
    href: "/venus/",
    websiteUrl: "https://www.venusconstructiongroup.ca/",
  },
];
