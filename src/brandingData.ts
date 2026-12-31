export type GalleryItem = {
  id: string;
  images: string[];
  videoSrc?: string;
  videoPoster?: string;
  description?: string;
  logo?: string;
  roundedLogo?: boolean;
  storeLink?: string;
  hash?: string;
  ratio?: string;
  showDescription?: boolean;
};

export type GalleryType = "photos" | "posters" | "branding";

export const brandingItems: GalleryItem[] = [
  {
    id: "red-graffiti",
    images: [
      "design/branding/red-graffiti/red-graffiti-1.jpg",
      "design/branding/red-graffiti/red-graffiti-2.jpg",
    ],
    // description: `I've started with taking a photo of a tree bark transforming it into yin yang, Abalych has drawn a graffiti which I have also placed on some tree texture. After some photoshop manipulations, I have printed it with my own hands on a screen printing machine.`,
    description:
      "Сделал фото коры дерева + наложил тэг подружки + сделал трафоретную печать на толстовку",
    showDescription: true,
  },
  // {
  //   id: "yin-yang-graffiti",
  //   images: [
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-hoodie-and-shirt.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-hoodie-1.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-hoodie-2.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-shirt-1.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-shirt-2.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-shirt-3.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-shirt-4.webp",
  //     "products/apparel/yin-yang-graffiti-blue/yin-yang-graffiti-blue-tank-top-back.webp",
  //   ],
  //   description: `I've started with taking a photo of a tree bark transforming it into yin yang, Abalych has drawn a graffiti which I have also placed on some tree texture. After some photoshop manipulations, I have printed it with my own hands on a screen printing machine.`,
  //   showDescription: true,
  // },
  // {
  //   id: "chick-fil-a",
  //   images: [
  //     "branding/chickfila/chickfila-1.webp",
  //     "branding/chickfila/chickfila-2.webp",
  //     "branding/chickfila/chickfila-3.webp",
  //     "branding/chickfila/chickfila-4.webp",
  //     "branding/chickfila/chickfila-5.webp",
  //   ],
  //   description:
  //     "As an assignment at Mohawk College I was given a task to create branding items for Chickfila",
  //   logo: "logos/mohawk-icon.svg",
  //   showDescription: true,
  // },
  // {
  //   id: "adobe",
  //   images: [
  //     "branding/adobe/adobe-1.webp",
  //     "branding/adobe/adobe-2.webp",
  //     "branding/adobe/adobe-3.webp",
  //   ],
  //   description:
  //     "As an assignment at Mohawk College I was given a task to create branding items and packaging for Adobe event",
  //   logo: "logos/mohawk-icon.svg",
  //   showDescription: true,
  // },
  {
    id: "chrysalis",
    images: [
      "design/branding/chrysalis/chrysalis-1.webp",
      "design/branding/chrysalis/chrysalis-2.webp",
      // "design/branding/chrysalis/chrysalis-1.webp",
      // "design/branding/chrysalis/chrysalis-2.webp",
      // "design/branding/chrysalis/chrysalis-1.webp",
      // "design/branding/chrysalis/chrysalis-2.webp",
      // "design/branding/chrysalis/chrysalis-1.webp",
      // "design/branding/chrysalis/chrysalis-2.webp",
    ],
    // description:
    //   'While working as an intern at the Hamilton Public Library (center branch), I have successfully accomplished a task of creating branding identity for a city-wide event "Hamilton Reads" which had as its book "Chrysalis". I have created not only the posters which you can see here, but also an animation.',
    description: `Разработал бренд-айдентику для городского мероприятия "Гамильтон Читает" пока стажировался в центральной библиотеке города Гамильтон (Онтарио). Сутью мероприятия было совместное прочтение книги "Chrysalis". На фото — постер и закладки.`,
    logo: "logos/hpl.svg",
    showDescription: true,
  },
  {
    id: "cayuga",
    images: [
      // TDOO: remove bg on the first picture
      "design/branding/cayuga/cayuga-3.webp",
      "design/branding/cayuga/cayuga-1.webp",
      "design/branding/cayuga/cayuga-2.webp",
    ],
    // description:
    //   "As an assignment at Mohawk College I was given a task to create a logo for a printing company in Ontario called Cayuga",
    description: `Создал логотип для печатной компании "Cayuga" пока учился в колледже Mohawk. Компания называется в честь малого поселения в Онтарио (откуда родом её основатель), одним из ключевых символов которого является берёза — её я и взял за основу логотипа.`,
    logo: "logos/mohawk-icon.svg",
    showDescription: true,
  },
  // {
  //   id: "nutrition-box",
  //   images: [
  //     "branding/nutrition-box/nutrition-box-1.webp",
  //     "branding/nutrition-box/nutrition-box-2.webp",
  //     "branding/nutrition-box/nutrition-box-3.webp",
  //     "branding/nutrition-box/nutrition-box-4.webp",
  //     "branding/nutrition-box/nutrition-box-5.webp",
  //     "branding/nutrition-box/nutrition-box-6.webp",
  //   ],
  //   description: `I've created packaging for Optimum Nutrition as a part of the Graphic Design program at Mohawk College`,
  //   logo: "logos/mohawk-icon.svg",
  //   showDescription: true,
  // },

  // {
  //   id: "hpl",
  //   images: [],
  //   videoSrc: "branding/hpl-animation/hpl-animation.mp4",
  //   videoPoster: "branding/hpl-animation/hpl-animation-preview.jpg",
  //   description: `This is a piece for "Hamilton Reads" year-long event in my city's library, which I've done branding identity for. It included posters and this animation.`,
  //   logo: "logos/hpl.svg",
  //   showDescription: true,
  // },
  // {
  //   id: "querido",
  //   images: [
  //     "branding/querido/querido-1.webp",
  //     "branding/querido/querido-2.webp",
  //     "branding/querido/querido-3.webp",
  //     "branding/querido/querido-4.webp",
  //   ],
  //   description: `A logo for Querido — a company whose goal is to provide horse owners with high quality toys for their animals, improving their wellbeing.`,
  //   logo: "logos/mohawk-icon.svg",
  //   showDescription: true,
  // },
];
