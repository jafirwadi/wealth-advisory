// Editorial Unsplash photography bundled as local WebP assets for static hosting.

const imageUrl = (name: string, width: 640 | 1400) =>
  `${import.meta.env.BASE_URL}images/${name}-${width}.webp`;

export type SiteImage = { id: string; alt: string; small: string; large: string };

export const images = {
  hero: {
    id: "1514924013411-cbf25faa35bb",
    small: imageUrl("hero", 640),
    large: imageUrl("hero", 1400),
    alt: "The red-brick Gooderham flatiron building in Toronto, framed by modern glass towers",
  },
  skyline: {
    id: "1507992781348-310259076fe0",
    small: imageUrl("skyline", 640),
    large: imageUrl("skyline", 1400),
    alt: "Toronto skyline and CN Tower seen across Lake Ontario at dusk",
  },
  towers: {
    id: "1449157291145-7efd050a4d0e",
    small: imageUrl("towers", 640),
    large: imageUrl("towers", 1400),
    alt: "Office towers rising into soft cloud, viewed from street level",
  },
  glass: {
    id: "1486406146926-c627a92ad1ab",
    small: imageUrl("glass", 640),
    large: imageUrl("glass", 1400),
    alt: "Glass office towers converging overhead against a pale sky",
  },
  writing: {
    id: "1434030216411-0b793f4b4173",
    small: imageUrl("writing", 640),
    large: imageUrl("writing", 1400),
    alt: "A person writing notes by hand at a wooden desk",
  },
  pen: {
    id: "1455390582262-044cdead277a",
    small: imageUrl("pen", 640),
    large: imageUrl("pen", 1400),
    alt: "Close view of a fountain pen writing on lined paper",
  },
  books: {
    id: "1456513080510-7bf3a84b82f8",
    small: imageUrl("books", 640),
    large: imageUrl("books", 1400),
    alt: "Open books and handwritten notes on a reading table",
  },
  library: {
    id: "1481627834876-b7833e8f5570",
    small: imageUrl("library", 640),
    large: imageUrl("library", 1400),
    alt: "A long library shelf of books lit by warm hanging lamps",
  },
  shelves: {
    id: "1507842217343-583bb7270b66",
    small: imageUrl("shelves", 640),
    large: imageUrl("shelves", 1400),
    alt: "Tall wooden shelves filled with bound volumes",
  },
  plans: {
    id: "1503387762-592deb58ef4e",
    small: imageUrl("plans", 640),
    large: imageUrl("plans", 1400),
    alt: "Hands marking up architectural drawings on a desk",
  },
  office: {
    id: "1497215728101-856f4ea42174",
    small: imageUrl("office", 640),
    large: imageUrl("office", 1400),
    alt: "A quiet office table beside tall windows overlooking the city",
  },
  corridor: {
    id: "1497366216548-37526070297c",
    small: imageUrl("corridor", 640),
    large: imageUrl("corridor", 1400),
    alt: "A calm, empty office corridor with dark panelling",
  },
  angles: {
    id: "1487958449943-2429e8be8625",
    small: imageUrl("angles", 640),
    large: imageUrl("angles", 1400),
    alt: "An angular white and glass building against a bright sky",
  },
  aerial: {
    id: "1517935706615-2717063c2225",
    small: imageUrl("aerial", 640),
    large: imageUrl("aerial", 1400),
    alt: "Aerial view of a waterfront city centre in warm evening light",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
