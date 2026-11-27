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
  {
    title: "RPX Medan",
    type: "gedung" as ProjectTypeId,
    from: "from-emerald-600",
    to: "to-emerald-900",
    image: "/Gudang RPX, Medan.png",
    location: "Medan",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "RPX Soetta",
    type: "gedung" as ProjectTypeId,
    from: "from-amber-600",
    to: "to-amber-900",
    image: "/Gudang RPX, Bandara Soekarno-Hatta.png",
    location: "Bandara Soekarno-Hatta",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Kantor RPX, Balikpapan",
    type: "gedung" as ProjectTypeId,
    from: "from-sky-600",
    to: "to-sky-900",
    image: "/RPX Balikpapan.jpg",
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
    image: "/Grand Office Cargill, Palembang.png",
    location: "Palembang",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Rumah di Bogor",
    type: "rumah-tinggal" as ProjectTypeId,
    from: "from-ink",
    to: "to-neutral-700",
    image: "/01.jpeg",
    location: "Bogor",
    year: "2023",
    scope: "Design & Build",
  },
  {
    title: "Cut & Fill — Site Development",
    type: "cut-fill" as ProjectTypeId,
    from: "from-stone-600",
    to: "to-stone-900",
    image: "/Cut and Fill, Subang.jpg",
    location: "Jakarta",
    year: "2023",
    scope: "Site Development",
  },
  {
    title: "Cart Path – The Manor Golf & Estate",
    type: "cart-path" as ProjectTypeId,
    from: "from-lime-700",
    to: "to-lime-900",
    image: "/01.jpeg",
    location: "The Manor Golf & Estate",
    year: "2023",
    scope: "Design & Build",
  },
];
