//TODO: simplify the data and its type
export type GalleryItem = {
  id: string;
  images: string[];
  videoSrc?: string;
  videoPoster?: string;
  description: { en: string; ru: string };
  logo?: string;
  roundedLogo?: boolean;
  storeLink?: string;
  hash?: string;
  ratio?: string;
  showDescription?: boolean;
};

// export type GalleryType = "photos" | "posters" | "branding";

export const posters: GalleryItem[] = [
  // {
  //   id: "norris",
  //   images: ["design/posters/lando-norris.webp"],
  //   description: {
  //     en: "Lando Norris Formula 1 poster",
  //     ru: "Постер Формулы-1 с Ландо Норрисом",
  //   },
  //   logo: "logos/urban-customz.webp",
  //   roundedLogo: true,
  //   hash: "LAJP*crj.jPV3:12Sztk-.OTwNXS",
  //   ratio: "1425/1900",
  //   showDescription: false,
  // },
  {
    id: "swift",
    images: [
      "design/posters/swift.webp",
      "design/posters/swift-preview.webp",
      // "posters/swift-disassembled.webp",
    ],
    description: {
      en: "Taylor Swift Life of a Showgirl album canvas",
      ru: `Холст по альбому Тейлор Свифт "Life of a Showgirl" сделанный в моё время работы в Urban Customz в Канаде`,
    },
    logo: "logos/urban-customz.webp",
    roundedLogo: true,
    hash: "L9GReSkPIJ0iAw4U%xoa05xt~U-l",
    ratio: "1875/2500",
    showDescription: false,
  },

  {
    id: "huntrix",
    images: [
      "design/posters/huntrix.webp",
      "design/posters/huntrix_preview.webp",
      // "posters/huntrix_disassembled-v2.webp",
    ],
    description: {
      en: "KPOP demon slayer canvas",
      ru: "Холст KPOP Demon Slayer сделанный в моё время работы в Urban Customz в Канаде",
    },
    logo: "logos/urban-customz.webp",
    roundedLogo: true,
    hash: "LEJ6j{EbD,M^%r9sNZs;^-Rj$S-o",
    ratio: "1875/2500",
    showDescription: false,
  },
  {
    id: "charles-leclerc",
    images: [
      "design/posters/leclerc.webp",
      "design/posters/leclerc-preview.webp",
      // "posters/leclerc_disassembled.webp",
    ],
    description: {
      en: "Charles Leclerc poster",
      ru: "Холст с Шарлем Леклером сделанный в моё время работы в Urban Customz в Канаде",
    },
    logo: "logos/urban-customz.webp",
    roundedLogo: true,
    hash: "LCIM{9K4cE,=8_E2xurX?^S2$jNG",
    ratio: "1875/2500",
    showDescription: false,
  },
  // {
  //   id: "blue-jays",
  //   images: ["posters/blue-jays.webp"],
  //   description: {
  //     en: "Go Jays Go!",
  //     ru: "Вперёд, Джейс!",
  //   },
  //   logo: "logos/urban-customz.webp",
  //   roundedLogo: true,
  //   hash: "L8B:?jIVIo%5-;EWRjn-N-Vr~VEL",
  //   ratio: "7.5/5",
  //   showDescription: true,
  // },
  // {
  //   id: "maleficent",
  //   images: ["posters/maleficent.webp", "posters/maleficent-preview.webp"],
  //   description: {
  //     en: "Maleficent poster",
  //     ru: "Постер с Малефисентой",
  //   },
  //   logo: "logos/urban-customz.webp",
  //   roundedLogo: true,
  //   hash: "",
  //   ratio: "",
  //   showDescription: false,
  // },
  // {
  //   id: "chica-fortnite",
  //   images: [
  //     "posters/chica-fortnite.webp",
  //     //"posters/chica-fortnite-2.webp"
  //   ],
  //   description: {
  //     en: "Made for a Twitch streamer with >2 million followers",
  //     ru: "Сделано для Twitch-стримерши с аудиторией более 2 миллионов подписчиков",
  //   },
  //   logo: "logos/urban-customz.webp",
  //   roundedLogo: true,
  //   hash: "LIG*%5?d?d?0m|bKxvV}%OIUNDX8",
  //   ratio: "15/20",
  //   showDescription: true,
  // },
  {
    id: "gym",
    images: ["design/posters/obesity.webp"],
    description: {
      en: "Gym poster",
      ru: "Постер сделанный в моё время работы в Urban Customz в Канаде",
    },
    logo: "logos/urban-customz.webp",
    roundedLogo: true,
    hash: "L4JHt0Ql00qFQ8%NK%Na00R,%2iw",
    ratio: "12/18",
    showDescription: true,
  },
  {
    id: "artlab-poster",
    images: ["design/posters/artlab.webp"],
    description: {
      en: "ArtLab poster",
      ru: "Постер сделанный на обучении у Вадима Гранича",
    },
    hash: "LQIX1j$~xVNH~UoeoIaxo}NIIqs,",
    ratio: "2000/2500",
    showDescription: false,
  },
  // {
  //   id: "capybara-cave",
  //   images: ["posters/capybara-cave.webp"],
  //   description: {
  //     en: "A photo manipulation I created using Photoshop",
  //     ru: "Фотомонтаж, который я создал в Photoshop",
  //   },
  //   hash: "L35ONkrW00py~Xs89Ek?9ZX9%2r=",
  //   ratio: "1/1",
  //   showDescription: false,
  // },
  // {
  //   id: "cyberpunk-capy",
  //   images: ["posters/cyberpunk-capy.webp"],
  //   description: {
  //     en: "A photo manipulation I created using Photoshop",
  //     ru: "Фотомонтаж, который я создал в Photoshop",
  //   },
  //   hash: "L696t@9:F~v~7jRNxbZx1C#Qs=I+",
  //   ratio: "1412/1652",
  //   showDescription: false,
  // },
  {
    id: "fencing",
    images: ["design/posters/fencing.webp"],
    description: {
      en: "A poster made with InDesign and Photoshop",
      ru: "Постер сделанный на обучении у Вадима Гранича",
    },
    hash: "LHQHLz.nU]GaD4*Jxu8_u%NGWVk=",
    ratio: "4/5",
    showDescription: false,
  },
  // TODO: добавить фото стикера вживую
  {
    id: "graffiti-bark-abalych",
    images: [
      "design/posters/graffiti-bark-abalych.webp",
      "design/posters/graffiti-bark-abalych-2.webp",
    ],
    description: {
      en: "Graffiti Bark Abalych sticker design",
      ru: "Сфотал дерево + наложил тэг подружки = лютый стикер",
    },
    storeLink: "graffiti-bark-sticker-20",
    hash: "L5F;[=+Z4o?H~V0g9u~C00-p-:-o",
    ratio: "1/1",
    showDescription: true,
  },
  // TODO: добавить фото стикера вживую
  {
    id: "graffiti-brak-abalych-green",
    images: ["design/posters/graffiti-bark-abalych-green.webp"],
    description: {
      en: "Green Graffiti Bark Abalych design",
      ru: "Сфотал дерево + наложил тэг подружки = лютый стикер",
    },
    hash: "LCDl}jDlVvR*nTSLR*s:_wSvXOn+",
    ratio: "1/1",
    showDescription: true,
  },
  {
    id: "ice-cold",
    images: ["design/posters/ice-cold.webp"],
    description: {
      en: "Some Cinema4D experimentation",
      ru: "Эксперимент в Cinema4D",
    },
    hash: "LIFFsrIoozoft7~qofRj?b-=WAof",
    ratio: "1264/1868",
    showDescription: true,
  },
  {
    id: "madness",
    images: ["design/posters/madness.webp"],
    description: {
      en: "Saturn devouring his son. InDesign and Photoshop.",
      ru: "Постер Сатурна, пожирающего своего сына",
    },
    hash: "LFKBRFWB~q%MIURjoft7_3xuD%IU",
    ratio: "1280/1600",
    showDescription: true,
  },
  {
    id: "pelevin",
    images: ["design/posters/pelevin.webp"],
    description: {
      en: "One of my favourite authors",
      ru: "Постер сделанный на обучении у Вадима Гранича. Пелевин — один из моих любимых авторов",
    },
    hash: "LELgeKWCp_tR_Nj[njj[UGfjmlRj",
    ratio: "1237/1600",
    showDescription: true,
  },
  {
    id: "skate-contest",
    images: ["design/posters/skate-contest.webp"],
    description: {
      en: "Skate contest poster",
      ru: "Постер сделанный на обучении у Вадима Гранича",
    },
    hash: "L8D[@gxc0JJ{?dxXX8NYB_RPv=X8",
    ratio: "1/1",
    showDescription: true,
  },
  // {
  //   id: "thin-and-fragile",
  //   images: ["posters/thin-and-fragile.webp"],
  //   description: {
  //     en: "Some more Cinema4D experimentation!",
  //     ru: "Ещё один эксперимент в Cinema4D!",
  //   },
  //   hash: "L8AwJ0RkRiogofayxu9G~pt6RkRj",
  //   ratio: "2/3",
  //   showDescription: true,
  // },
  // {
  //   id: "painting",
  //   images: ["posters/painting.webp"],
  //   description: {
  //     en: "The only actual painting",
  //     ru: "Единственная настоящая картина",
  //   },
  //   hash: "L8Gt4[X+IWJEuh-pkUR+,Jxa}qxs",
  //   ratio: "1000/1318",
  //   showDescription: true,
  // },
  // {
  //   id: "arsenal",
  //   images: [
  //     "posters/arsenal.webp",
  //     "posters/arsenal-preview.webp",
  //     "posters/arsenal-disassembled.webp",
  //   ],
  //   description: {
  //     en: "Arsenal canvas",
  //     ru: "Холст Arsenal",
  //   },
  //   logo: "logos/urban-customz.webp",
  //   roundedLogo: true,
  //   hash: "LGJFu?S~%NWC}[,EK4oLJUIoo}ae",
  //   ratio: "2500/1875",
  //   showDescription: false,
  // },
];
