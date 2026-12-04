// Editorial Unsplash photography, optimized and hosted as project assets.
import hero640 from "@/assets/photos/hero-640.webp.asset.json";
import hero1400 from "@/assets/photos/hero-1400.webp.asset.json";
import skyline640 from "@/assets/photos/skyline-640.webp.asset.json";
import skyline1400 from "@/assets/photos/skyline-1400.webp.asset.json";
import towers640 from "@/assets/photos/towers-640.webp.asset.json";
import towers1400 from "@/assets/photos/towers-1400.webp.asset.json";
import glass640 from "@/assets/photos/glass-640.webp.asset.json";
import glass1400 from "@/assets/photos/glass-1400.webp.asset.json";
import writing640 from "@/assets/photos/writing-640.webp.asset.json";
import writing1400 from "@/assets/photos/writing-1400.webp.asset.json";
import pen640 from "@/assets/photos/pen-640.webp.asset.json";
import pen1400 from "@/assets/photos/pen-1400.webp.asset.json";
import books640 from "@/assets/photos/books-640.webp.asset.json";
import books1400 from "@/assets/photos/books-1400.webp.asset.json";
import library640 from "@/assets/photos/library-640.webp.asset.json";
import library1400 from "@/assets/photos/library-1400.webp.asset.json";
import shelves640 from "@/assets/photos/shelves-640.webp.asset.json";
import shelves1400 from "@/assets/photos/shelves-1400.webp.asset.json";
import plans640 from "@/assets/photos/plans-640.webp.asset.json";
import plans1400 from "@/assets/photos/plans-1400.webp.asset.json";
import office640 from "@/assets/photos/office-640.webp.asset.json";
import office1400 from "@/assets/photos/office-1400.webp.asset.json";
import corridor640 from "@/assets/photos/corridor-640.webp.asset.json";
import corridor1400 from "@/assets/photos/corridor-1400.webp.asset.json";
import angles640 from "@/assets/photos/angles-640.webp.asset.json";
import angles1400 from "@/assets/photos/angles-1400.webp.asset.json";
import aerial640 from "@/assets/photos/aerial-640.webp.asset.json";
import aerial1400 from "@/assets/photos/aerial-1400.webp.asset.json";
export type SiteImage = { id: string; alt: string; small: string; large: string };

export const images = {
  hero: {
    id: "1514924013411-cbf25faa35bb",
    small: hero640.url,
    large: hero1400.url,
    alt: "The red-brick Gooderham flatiron building in Toronto, framed by modern glass towers",
  },
  skyline: {
    id: "1507992781348-310259076fe0",
    small: skyline640.url,
    large: skyline1400.url,
    alt: "Toronto skyline and CN Tower seen across Lake Ontario at dusk",
  },
  towers: {
    id: "1449157291145-7efd050a4d0e",
    small: towers640.url,
    large: towers1400.url,
    alt: "Office towers rising into soft cloud, viewed from street level",
  },
  glass: {
    id: "1486406146926-c627a92ad1ab",
    small: glass640.url,
    large: glass1400.url,
    alt: "Glass office towers converging overhead against a pale sky",
  },
  writing: {
    id: "1434030216411-0b793f4b4173",
    small: writing640.url,
    large: writing1400.url,
    alt: "A person writing notes by hand at a wooden desk",
  },
  pen: {
    id: "1455390582262-044cdead277a",
    small: pen640.url,
    large: pen1400.url,
    alt: "Close view of a fountain pen writing on lined paper",
  },
  books: {
    id: "1456513080510-7bf3a84b82f8",
    small: books640.url,
    large: books1400.url,
    alt: "Open books and handwritten notes on a reading table",
  },
  library: {
    id: "1481627834876-b7833e8f5570",
    small: library640.url,
    large: library1400.url,
    alt: "A long library shelf of books lit by warm hanging lamps",
  },
  shelves: {
    id: "1507842217343-583bb7270b66",
    small: shelves640.url,
    large: shelves1400.url,
    alt: "Tall wooden shelves filled with bound volumes",
  },
  plans: {
    id: "1503387762-592deb58ef4e",
    small: plans640.url,
    large: plans1400.url,
    alt: "Hands marking up architectural drawings on a desk",
  },
  office: {
    id: "1497215728101-856f4ea42174",
    small: office640.url,
    large: office1400.url,
    alt: "A quiet office table beside tall windows overlooking the city",
  },
  corridor: {
    id: "1497366216548-37526070297c",
    small: corridor640.url,
    large: corridor1400.url,
    alt: "A calm, empty office corridor with dark panelling",
  },
  angles: {
    id: "1487958449943-2429e8be8625",
    small: angles640.url,
    large: angles1400.url,
    alt: "An angular white and glass building against a bright sky",
  },
  aerial: {
    id: "1517935706615-2717063c2225",
    small: aerial640.url,
    large: aerial1400.url,
    alt: "Aerial view of a waterfront city centre in warm evening light",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
