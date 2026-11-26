export type Locale = "en" | "id";

export type ProjectTypeId = "gedung" | "rumah-tinggal" | "cut-fill" | "cart-path";

type Dictionary = {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    contact: string;
    getQuote: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    since: string;
    statement: string;
    statementHighlight: string;
  };
  stats: {
    projectsCompleted: string;
    yearsExperience: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    imageAlt1: string;
    imageAlt2: string;
    points: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; desc: string }[];
  };
  benefits: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; desc: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    discussCta: string;
    viewDetails: string;
    all: string;
  };
  projectTypes: Record<ProjectTypeId, string>;
  projectModal: {
    location: string;
    year: string;
    scope: string;
    close: string;
  };
  contact: {
    title: string;
    description: string;
    callUs: string;
    emailUs: string;
  };
  footer: {
    tagline: string;
    navigate: string;
    contact: string;
    rights: string;
    builtWith: string;
  };
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      getQuote: "Get a Quote",
    },
    hero: {
      badge: "Trusted Construction Partner",
      titleLine1: "We Build",
      titleLine2: "Your Future",
      description:
        "{name} delivers reliable, high-quality construction, from homes to commercial landmarks. {tagline}.",
      ctaPrimary: "Start Your Project →",
      ctaSecondary: "View Our Work",
      since: "Since 2025",
      statement: "Built on trust,",
      statementHighlight: "grown together.",
    },
    stats: {
      projectsCompleted: "Projects Completed",
      yearsExperience: "Years Experience",
    },
    about: {
      eyebrow: "Who We Are",
      title: "Building dreams into reality, together",
      paragraph1:
        "{name} was founded in 2025, built on construction experience dating back to 1996. Over more than 29 years, we have developed strong capabilities across a wide range of construction work, making us a reliable partner for projects that are high-quality, safe, and built for long-term value.",
      paragraph2:
        "Our experience spans multiple sectors, including offices, warehouses, hospitality, industrial facilities, farms, and golf courses. With a focus on quality, professionalism, and client satisfaction, we are committed to being a trusted partner in delivering every project on time, efficiently, and to the highest standards.",
      imageAlt1: "Quality Craftsmanship",
      imageAlt2: "Expert Team",
      points: [
        "Licensed and insured construction company",
        "Experienced engineers, architects & site crews",
        "Honest timelines and transparent reporting",
        "Local knowledge across Indonesia",
      ],
    },
    services: {
      eyebrow: "What We Do",
      title: "Our construction services",
      description:
        "A complete range of services to take your project from the ground up, or to transform what already exists.",
      items: [
        {
          title: "General Construction",
          desc: "End-to-end construction of residential and commercial buildings, delivered on time and on budget.",
        },
        {
          title: "Design & Build",
          desc: "Integrated architecture and engineering so your vision moves seamlessly from concept to keys.",
        },
        {
          title: "Commercial Projects",
          desc: "Offices, retail, and industrial spaces built to the highest standards of quality and safety.",
        },
        {
          title: "Renovation & Retrofit",
          desc: "Modernize, expand, or restore existing structures with minimal disruption to your operations.",
        },
        {
          title: "Infrastructure",
          desc: "Roads, drainage, and site development executed by experienced civil engineering teams.",
        },
        {
          title: "Project Management",
          desc: "Transparent planning, procurement, and supervision that keeps every stakeholder aligned.",
        },
      ],
    },
    benefits: {
      eyebrow: "Why Choose Us",
      title: "The advantages of building with us",
      description:
        "We've earned our clients' trust by doing the fundamentals exceptionally well, project after project.",
      items: [
        {
          title: "Proven Quality",
          desc: "Rigorous quality control at every stage, backed by a workmanship guarantee.",
        },
        {
          title: "On-Time Delivery",
          desc: "Disciplined scheduling and reporting so your project finishes when promised.",
        },
        {
          title: "Safety First",
          desc: "Certified safety standards protect our crews, your site, and the community.",
        },
        {
          title: "Transparent Pricing",
          desc: "Clear, itemized quotes with no hidden costs or surprise change orders.",
        },
      ],
    },
    projects: {
      eyebrow: "Our Portfolio",
      title: "Projects we're proud of",
      description:
        "A selection of the homes, buildings, and infrastructure we've delivered for our clients.",
      discussCta: "Discuss your project →",
      viewDetails: "View details →",
      all: "All",
    },
    projectTypes: {
      gedung: "Buildings",
      "rumah-tinggal": "Residential Houses",
      "cut-fill": "Cut & Fill",
      "cart-path": "Cart Path",
    },
    projectModal: {
      location: "Location",
      year: "Year",
      scope: "Scope",
      close: "Close",
    },
    contact: {
      title: "Ready to build your future?",
      description:
        "Tell us about your project and get a free, no-obligation quote from our team. Let's turn your dreams into reality.",
      callUs: "Call us",
      emailUs: "Email us",
    },
    footer: {
      tagline:
        "{name} is a full-service construction company turning your dreams into reality with quality, safety, and trust.",
      navigate: "Navigate",
      contact: "Contact",
      rights: "All rights reserved.",
      builtWith: "Built with care · Quality · Safety · Trust",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      services: "Layanan",
      projects: "Proyek",
      contact: "Kontak",
      getQuote: "Minta Penawaran",
    },
    hero: {
      badge: "Mitra Konstruksi Terpercaya",
      titleLine1: "Kami Membangun",
      titleLine2: "Masa Depan Anda",
      description:
        "{name} menghadirkan konstruksi yang andal dan berkualitas tinggi, dari rumah hingga bangunan komersial. {tagline}.",
      ctaPrimary: "Mulai Proyek Anda →",
      ctaSecondary: "Lihat Hasil Karya Kami",
      since: "Sejak 2025",
      statement: "Dibangun di atas kepercayaan,",
      statementHighlight: "tumbuh bersama.",
    },
    stats: {
      projectsCompleted: "Proyek Selesai",
      yearsExperience: "Tahun Pengalaman",
    },
    about: {
      eyebrow: "Siapa Kami",
      title: "Membangun impian menjadi nyata, bersama",
      paragraph1:
        "{name} didirikan pada tahun 2025, dibangun di atas pengalaman konstruksi sejak 1996. Selama lebih dari 29 tahun, kami telah mengembangkan kapabilitas yang kuat di berbagai jenis pekerjaan konstruksi, menjadikan kami mitra yang andal untuk proyek berkualitas tinggi, aman, dan bernilai jangka panjang.",
      paragraph2:
        "Pengalaman kami mencakup berbagai sektor, termasuk perkantoran, gudang, perhotelan, fasilitas industri, pertanian, dan lapangan golf. Dengan fokus pada kualitas, profesionalisme, dan kepuasan klien, kami berkomitmen menjadi mitra terpercaya dalam menyelesaikan setiap proyek tepat waktu, efisien, dan sesuai standar tertinggi.",
      imageAlt1: "Kualitas Pengerjaan",
      imageAlt2: "Tim Ahli",
      points: [
        "Perusahaan konstruksi berlisensi dan terasuransi",
        "Insinyur, arsitek & kru lapangan yang berpengalaman",
        "Jadwal yang jujur dan pelaporan yang transparan",
        "Pengetahuan lokal di seluruh Indonesia",
      ],
    },
    services: {
      eyebrow: "Apa yang Kami Kerjakan",
      title: "Layanan konstruksi kami",
      description:
        "Rangkaian layanan lengkap untuk membangun proyek Anda dari awal, atau mengubah bangunan yang sudah ada.",
      items: [
        {
          title: "Konstruksi Umum",
          desc: "Konstruksi menyeluruh untuk bangunan residensial dan komersial, selesai tepat waktu dan sesuai anggaran.",
        },
        {
          title: "Desain & Bangun",
          desc: "Arsitektur dan teknik terintegrasi sehingga visi Anda berjalan mulus dari konsep hingga serah kunci.",
        },
        {
          title: "Proyek Komersial",
          desc: "Perkantoran, ritel, dan ruang industri yang dibangun sesuai standar kualitas dan keselamatan tertinggi.",
        },
        {
          title: "Renovasi & Retrofit",
          desc: "Modernisasi, perluasan, atau pemulihan bangunan yang ada dengan gangguan operasional seminimal mungkin.",
        },
        {
          title: "Infrastruktur",
          desc: "Jalan, drainase, dan pengembangan lahan yang dikerjakan oleh tim teknik sipil berpengalaman.",
        },
        {
          title: "Manajemen Proyek",
          desc: "Perencanaan, pengadaan, dan pengawasan yang transparan agar semua pemangku kepentingan selaras.",
        },
      ],
    },
    benefits: {
      eyebrow: "Mengapa Memilih Kami",
      title: "Keunggulan membangun bersama kami",
      description:
        "Kami meraih kepercayaan klien dengan menjalankan hal-hal mendasar secara luar biasa, di setiap proyek.",
      items: [
        {
          title: "Kualitas Terbukti",
          desc: "Kontrol kualitas yang ketat di setiap tahap, didukung garansi pengerjaan.",
        },
        {
          title: "Pengiriman Tepat Waktu",
          desc: "Penjadwalan dan pelaporan yang disiplin sehingga proyek Anda selesai sesuai jadwal.",
        },
        {
          title: "Keselamatan Utama",
          desc: "Standar keselamatan bersertifikat melindungi kru, lokasi proyek, dan masyarakat sekitar.",
        },
        {
          title: "Harga Transparan",
          desc: "Penawaran yang jelas dan terperinci tanpa biaya tersembunyi atau perubahan biaya mendadak.",
        },
      ],
    },
    projects: {
      eyebrow: "Portofolio Kami",
      title: "Proyek yang kami banggakan",
      description:
        "Beberapa rumah, bangunan, dan infrastruktur yang telah kami selesaikan untuk klien kami.",
      discussCta: "Diskusikan proyek Anda →",
      viewDetails: "Lihat detail →",
      all: "Semua",
    },
    projectTypes: {
      gedung: "Gedung",
      "rumah-tinggal": "Rumah Tinggal",
      "cut-fill": "Cut n Fill",
      "cart-path": "Cart Path",
    },
    projectModal: {
      location: "Lokasi",
      year: "Tahun",
      scope: "Lingkup",
      close: "Tutup",
    },
    contact: {
      title: "Siap membangun masa depan Anda?",
      description:
        "Ceritakan proyek Anda dan dapatkan penawaran gratis tanpa kewajiban dari tim kami. Mari wujudkan impian Anda menjadi nyata.",
      callUs: "Hubungi kami",
      emailUs: "Email kami",
    },
    footer: {
      tagline:
        "{name} adalah perusahaan konstruksi layanan penuh yang mewujudkan impian Anda dengan kualitas, keselamatan, dan kepercayaan.",
      navigate: "Navigasi",
      contact: "Kontak",
      rights: "Seluruh hak cipta dilindungi.",
      builtWith: "Dibangun dengan sepenuh hati · Kualitas · Keselamatan · Kepercayaan",
    },
  },
};
