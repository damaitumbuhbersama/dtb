import type { ProjectTypeId } from "./i18n/dictionaries";

export const SITE = {
  name: "Damai Tumbuh Bersama",
  tagline: "Turning Your Dreams Into Reality",
  hashtag: "#TurningYourDreamsIntoReality",
  phoneDisplay: "+62 813-1756-7800",
  phoneHref: "+6281317567800",
  email: "info@damaitumbuhbersama.com",
  location: "Jakarta, Indonesia",
};

export const NAV_LINKS = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

export const PROJECT_TYPES: ProjectTypeId[] = [
  "gedung",
  "rumah-tinggal",
  "cut-fill",
  "cart-path",
];

export const PROJECTS = [
  // gedung
  {
    title: "Gudang RPX Medan",
    type: "gedung" as ProjectTypeId,
    from: "from-emerald-600",
    to: "to-emerald-900",
    images: ["/Gudang RPX, Medan.png"],
    location: "Medan",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Gudang RPX Bandara Soekarno-Hatta",
    type: "gedung" as ProjectTypeId,
    from: "from-indigo-600",
    to: "to-indigo-900",
    images: ["/Gudang RPX, Bandara Soekarno-Hatta.png"],
    location: "Bandara Soekarno-Hatta",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Gedung Satelit RPX Jakarta",
    type: "gedung" as ProjectTypeId,
    from: "from-teal-600",
    to: "to-teal-900",
    images: ["/Gedung Satelit RPX, Jakarta.png"],
    location: "Jakarta",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "RPX Balikpapan",
    type: "gedung" as ProjectTypeId,
    from: "from-sky-600",
    to: "to-sky-900",
    images: ["/RPX Balikpapan.JPG"],
    location: "Balikpapan",
    year: "2023",
    scope: "Design & Build",
    description:
      "A modern 3-story family home with sustainable materials and natural lighting throughout.",
  },
  {
    title: "Grand Office Cargill",
    type: "gedung" as ProjectTypeId,
    from: "from-brand",
    to: "to-brand-dark",
    images: ["/Grand Office Cargill, Palembang.png"],
    location: "Palembang",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Gate Jakarta Aeroville",
    type: "gedung" as ProjectTypeId,
    from: "from-orange-600",
    to: "to-orange-900",
    images: [
      "/Gate Jakarta Aeroville, Soekarno-Hatta Airport.jpg",
      "/Gate Jakarta Aeroville, Soekarno-Hatta Airport (1).jpg",
    ],
    location: "Jakarta",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Farm Quality Gold Fish",
    type: "gedung" as ProjectTypeId,
    from: "from-cyan-600",
    to: "to-cyan-900",
    images: ["/Farm Quality Gold Fish, Bogor.png"],
    location: "Bogor",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Gedung Satelit RPX",
    type: "gedung" as ProjectTypeId,
    from: "from-violet-600",
    to: "to-violet-900",
    images: ["/Gedung Satelit RPX, Jakarta.png"],
    location: "Jakarta",
    year: "2023",
    scope: "Design & Build",
  },
  // rumah tinggal
  {
    title: "Rumah Tinggal",
    type: "rumah-tinggal" as ProjectTypeId,
    from: "from-rose-600",
    to: "to-rose-900",
    images: [
      "/Rumah Tinggal, Tangerang Selatan.jpg",
      "/Rumah Tinggal, Tangerang Selatan (1).jpg",
      "/Rumah Tinggal, Tangerang Selatan (2).jpg",
    ],
    location: "Tangerang Selatan",
    year: "2023",
    scope: "Design & Build",
  },
  // cut & fill
  {
    title: "Cut & Fill",
    type: "cut-fill" as ProjectTypeId,
    from: "from-stone-600",
    to: "to-stone-900",
    images: ["/Cut and Fill, Subang.jpg"],
    location: "Subang",
    year: "2023",
    scope: "Site Development",
  },
  // cart path
  {
    title: "Cart Path – The Manor Golf & Estate",
    type: "cart-path" as ProjectTypeId,
    from: "from-lime-700",
    to: "to-lime-900",
    images: ["/Cart Path, The Manor Golf & Estate.JPG"],
    location: "The Manor Golf & Estate",
    year: "2023",
    scope: "Design & Build",
  },
];
