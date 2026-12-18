import type { ImageMetadata } from "astro";
import casaSeatPhoto from "../assets/images/casa-seat-upf.jpeg";
import bootcampPhoto from "../assets/images/gapb-sergisantana.jpeg";
import memenginyPhoto from "../assets/images/MEMEnginy-UAB.jpeg";
import type { BrandLogo } from "./brandLogo";

export type TalkLink = {
  label: string;
  url: string;
};

export type TalkPhoto = {
  src: ImageMetadata;
  alt: string;
  caption: string;
  aspect?: "video" | "portrait";
};

export type Talk = {
  title: string;
  event: string;
  date: string;
  location: string;
  summary?: string;
  links: TalkLink[];
  logo: BrandLogo[];
  photos?: TalkPhoto[];
};

export const talks: Talk[] = [
  {
    title: "Software development and careers in automotive engineering",
    event: "MEMEnginy / UAB",
    date: "2026",
    location: "Barcelona, Spain",
    links: [{ label: "MEMEnginy", url: "https://www.memenginy.cat/" }],
    logo: [
      {
        src: "/images/logos/memenginy.svg",
        alt: "MEMEnginy logo",
        initials: "MEM",
        surface: "light",
      },
    ],
    photos: [
      {
        src: memenginyPhoto,
        alt: "Sergi Santana speaking at the MEMEnginy event at UAB",
        caption: "Speaking at MEMEnginy, Universitat Autònoma de Barcelona.",
      },
    ],
  },
  {
    title: "Software-Defined Vehicles and connected vehicle technologies",
    event: "CASA SEAT / UPF — EHub (Engineering Hub)",
    date: "2026",
    location: "Barcelona, Spain",
    links: [{ label: "EHub — Engineering Hub", url: "https://engineeringhub.cat/" }],
    logo: [
      {
        src: "/images/logos/ehub.svg",
        alt: "Engineering Hub logo",
        initials: "EHub",
        surface: "dark",
      },
    ],
    photos: [
      {
        src: casaSeatPhoto,
        alt: "Sergi Santana presenting at CASA SEAT with the UPF Engineering Hub",
        caption: "Talk at CASA SEAT with the UPF Engineering Hub.",
      },
    ],
  },
  {
    title: "Startup scouting for connected-car partnerships",
    event: "Mobile World Congress (MWC) Open Innovation Challenge 2025",
    date: "2025",
    location: "Barcelona, Spain",
    summary:
      "Represented SEAT in startup scouting sessions to identify partners for our connected-car app portfolio.",
    links: [
      {
        label: "MWC Open Innovation Challenge 2025",
        url: "https://mwc-open-innovation-challenge-2025.b2match.io/",
      },
      {
        label: "Project information",
        url: "https://proyecto-ascender.com/en/mobile-world-congress-2025-2/",
      },
    ],
    logo: [
      {
        src: "/images/logos/accio.png",
        alt: "ACCIÓ and Generalitat de Catalunya logo",
        initials: "ACCIÓ",
        surface: "light",
      },
    ],
  },
  {
    title: "Automotive platform engineering workshops",
    event: "Google Automotive Partner Bootcamp",
    date: "2025–2026",
    location: "San Francisco, USA",
    links: [],
    logo: [
      {
        src: "/images/logos/google.svg",
        alt: "Google logo",
        initials: "G",
        surface: "light",
      },
    ],
    photos: [
      {
        src: bootcampPhoto,
        alt: "Sergi Santana standing in front of the Android statue at Google",
        caption: "At the Google Automotive Partner Bootcamp in San Francisco.",
        aspect: "portrait",
      },
    ],
  },
];
