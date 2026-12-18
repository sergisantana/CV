import type { BrandLogo } from "./brandLogo";

export type AcademyEntry = {
  category: "Education" | "Course";
  title: string;
  institution: string;
  institutionUrl?: string;
  dates: string;
  description?: string;
  logo?: BrandLogo[];
  finalProject?: {
    title: string;
    url: string;
  };
};

export type AcademyProject = {
  title: string;
  dates: string;
  description: string;
  author: string;
  context?: string;
  logo?: BrandLogo[];
  url?: string;
};

const upcLogo: BrandLogo[] = [
  {
    src: "/images/logos/upc.svg",
    alt: "Universitat Politècnica de Catalunya logo",
    initials: "UPC",
    surface: "light",
  },
];

const uabLogo: BrandLogo[] = [
  {
    src: "/images/logos/uab.png",
    alt: "Universitat Autònoma de Barcelona logo",
    initials: "UAB",
    surface: "light",
  },
];

export const academy: AcademyEntry[] = [
  {
    category: "Education",
    title: "B.Sc. in Audiovisual Systems Engineering",
    institution: "Universitat Politècnica de Catalunya (UPC)",
    dates: "2009–2015",
    description: "Final Degree Project (TFG), awarded 10/10 with honors.",
    finalProject: {
      title: "Design and Implementation of a Class D Audio Amplifier",
      url: "https://upcommons.upc.edu/entities/publication/1261e605-9153-45e8-a009-5bcd9060d65d",
    },
    logo: upcLogo,
  },
  {
    category: "Course",
    title: "Android Kotlin Developer Nanodegree (400 hours)",
    institution: "Udacity",
    institutionUrl: "https://www.udacity.com/",
    dates: "2024",
    description: "Online professional program focused on Android development with Kotlin.",
    logo: [
      {
        src: "/images/logos/udacity.svg",
        alt: "Udacity logo",
        initials: "U",
        surface: "light",
      },
    ],
  },
  {
    category: "Course",
    title: "Specialized Program in UX Design (80 hours)",
    institution: "Instituto Superior para el Desarrollo de Internet (ISDI)",
    institutionUrl: "https://masters.isdi.education/pmax-negocios-v2/",
    dates: "2025",
    description: "Specialized studies in user experience design.",
    logo: [
      {
        src: "/images/logos/isdi.svg",
        alt: "ISDI logo",
        initials: "ISDI",
        surface: "dark",
      },
    ],
  },
];

export const supervisedProjects: AcademyProject[] = [
  {
    title: "Design and Implementation of an Android App to Manage and Monitor a Vehicle",
    dates: "2026",
    description: "An Android application for managing a vehicle and monitoring its status.",
    author: "Inés Martí",
    context: "ELTICA · UPC",
    logo: upcLogo,
  },
  {
    title: "Design and Development of a Web App for Vehicle Maintenance",
    dates: "2025",
    description: "A web application to support vehicle maintenance management.",
    author: "Marc Campi",
    context: "ELTICA · UPC",
    logo: upcLogo,
  },
  {
    title: "Development of a Web App Analytics for Vehicle Infotainment",
    dates: "2024",
    description: "A web application for analytics related to vehicle infotainment.",
    author: "Raúl Quirós",
    context: "Universitat Autònoma de Barcelona (UAB)",
    logo: uabLogo,
  },
  {
    title: "Development of Infotainment App to display racing vehicle signals",
    dates: "2023",
    description: "An infotainment application that displays signals from a racing vehicle.",
    author: "David Cosialls",
    context: "Universitat Politècnica de Catalunya (UPC)",
    logo: upcLogo,
    url: "https://upcommons.upc.edu/entities/publication/df9a8345-693f-48c0-a118-a6fe63fb76b6",
  },
];
