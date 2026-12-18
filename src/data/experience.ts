import type { BrandLogo } from "./brandLogo";

export type Experience = {
  role: string;
  subtitle?: string;
  company: string;
  dates: string;
  summary: string;
  logo: BrandLogo[];
  current?: boolean;
  programLink?: {
    label: string;
    url: string;
  };
};

export const experience: Experience[] = [
  {
    role: "Senior System Software Engineer",
    company: "SEAT, S.A. / CUPRA",
    dates: "Jan 2022 — Present",
    summary:
      "Set cross-brand AOSP platform standards, build internal tooling and AI-powered automation, and improve CI/CD reliability for connected-car software.",
    current: true,
    logo: [
      {
        src: "/images/logos/seat-sa-lockup.png",
        darkSrc: "/images/logos/seat-cupra.svg",
        alt: "SEAT S.A. and CUPRA logo",
        initials: "SEAT/CUPRA",
      },
    ],
  },
  {
    role: "Associate Professor",
    subtitle: "Master's in Automotive Electricity and Electronics (ELTICA)",
    company: "Universitat Politècnica de Catalunya (UPC)",
    dates: "Sep 2024 — Present",
    current: true,
    summary: "Teach software development fundamentals and mentor master's students through their final projects.",
    logo: [
      {
        src: "/images/logos/upc.svg",
        alt: "Universitat Politècnica de Catalunya logo",
        initials: "UPC",
        surface: "light",
      },
    ],
    programLink: {
      label: "ELTICA master's programme",
      url: "https://cms.upc.edu/esp/estudis/formacio/curs/200200/master-formacio-permanent-electricitat-electronica-automobil-eltica-2026-27/",
    },
  },
  {
    role: "In-Car Web Applications Engineer",
    company: "Volkswagen Group Services",
    dates: "Mar 2021 — Dec 2021",
    summary:
      "Built in-vehicle web apps for commerce and user onboarding, plus a shared vehicle-signal framework adopted by 30 developers.",
    logo: [
      {
        src: "/images/logos/vw-group-services.svg",
        alt: "Volkswagen Group Services logo",
        initials: "VWGS",
        surface: "light",
      },
    ],
  },
  {
    role: "WebApp Platform Owner",
    company: "Capgemini Engineering",
    dates: "Dec 2017 — Mar 2021",
    summary:
      "Owned a Chromium and JavaScript-based embedded web platform, coordinating architecture, integrations, suppliers, and test automation.",
    logo: [
      {
        src: "/images/logos/capgemini-engineering.svg",
        alt: "Capgemini Engineering logo",
        initials: "CE",
        surface: "light",
      },
    ],
  },
  {
    role: "Software / Web Developer",
    company: "Vicente Torns",
    dates: "Oct 2015 — Dec 2017",
    summary:
      "Built web applications and database automation to streamline manufacturing, production management, and logistics workflows.",
    logo: [
      {
        src: "/images/logos/vicente-torns.png",
        alt: "Vicente Torns logo",
        initials: "VT",
        surface: "light",
        size: "large",
      },
    ],
  },
];
