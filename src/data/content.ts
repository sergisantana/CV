import type { ImageMetadata } from "astro";
import type { BrandLogo } from "./brandLogo";
import casaSeatPhoto from "../assets/images/casa-seat-upf.jpeg";
import bootcampPhoto from "../assets/images/gapb-sergisantana.jpeg";
import memenginyPhoto from "../assets/images/MEMEnginy-UAB.jpeg";

export type SocialLink = {
  kind: "github" | "linkedin" | "email";
  href: string;
  label: string;
};

export type Experience = {
  role: string;
  subtitle?: string;
  company: string;
  dates: string;
  bullets: string[];
  logo: BrandLogo[];
  current?: boolean;
  programLink?: {
    label: string;
    url: string;
  };
};

export type Skill = {
  name: string;
  icon: string;
  url: string;
  logo?: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type StackTechnology = {
  name: string;
  logos: string[];
};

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

const socialLinks: SocialLink[] = [
  { kind: "github", href: "https://github.com/sergisantana", label: "GitHub" },
  { kind: "linkedin", href: "https://www.linkedin.com/in/sergi-santana-616866bb/", label: "LinkedIn" },
  { kind: "email", href: "mailto:sergi.santana.ruiz@gmail.com", label: "Email" },
];

export const siteContent = {
  site: {
    language: "en",
    name: "Sergi Santana",
    title: "Sergi Santana — Senior System Software Engineer",
    description:
      "Sergi Santana is a Senior System Software Engineer working across automotive platforms, developer tooling, and AI-assisted engineering.",
  },
  navigation: {
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    skipToContent: "Skip to content",
    links: [
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Academy", href: "#academy" },
      { label: "Talks", href: "#talks" },
      { label: "Contact", href: "#contact" },
    ],
  },
  about: {
    location: "Barcelona, Spain",
    roleTitle: "Senior System Software Engineer",
    tagline: "Automotive Platforms, Tooling & AI",
    biography:
      "I build software and platforms for connected vehicles, with 10+ years of experience across Android Automotive (AAOS/AOSP), embedded web platforms, and internal developer tooling. I work across architecture, automation, and AI-assisted engineering to help teams deliver reliable software at scale.",
    currentStackHeading: "Current stack",
    currentStackAriaLabel: "Current technologies",
    downloadCvLabel: "Download CV",
    openPdfLabel: "Open PDF",
    pdfPath: "cv-sergi-santana.pdf",
    pdfDownloadName: "Sergi-Santana-CV.pdf",
    socialLinks,
  },
  sections: {
    experience: { eyebrow: "Career", title: "Experience" },
    skills: { eyebrow: "Technologies", title: "Skills" },
    academy: { eyebrow: "Education & courses", title: "Academy" },
    talks: { eyebrow: "On the record", title: "Talks & industry engagement" },
    contact: { eyebrow: "Get in touch", title: "Contact" },
  },
  experienceLabels: {
    bulletMarker: "•",
  },
  academyLabels: {
    supervisedProjects: "Supervised projects",
    finalProjectPrefix: "Final Degree Project (TFG): ",
    authorPrefix: "Author: ",
    viewProject: "View project",
  },
  talksLabels: {
    links: "links",
  },
  contact: {
    email: "sergi.santana.ruiz@gmail.com",
    description:
      "Interested in automotive software, platform engineering, or developer tooling? Feel free to reach out.",
    copyButtonAriaLabel: "Copy email address",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    copiedMessage: "Email copied to clipboard.",
    copyUnavailableMessage: "Copy unavailable. Select the email address to copy it.",
    socialLinks: [socialLinks[1], socialLinks[0]],
  },
  avatar: {
    toggleLabel: "Toggle greeting avatar",
    greeting: "Hey! 👋",
  },
  themeToggle: {
    label: "Toggle color theme",
  },
  footer: {
    copyright: "Sergi Santana © 2026.",
    builtWith: "Built with Astro · Hosted on GitHub Pages",
  },
} as const;

export const experience: Experience[] = [
  {
    role: "Senior System Software Engineer",
    company: "SEAT, S.A. / CUPRA",
    dates: "Jan 2022 — Present",
    bullets: [
      "Set cross-brand **AOSP platform standards**.",
      "Build internal tooling and AI-powered automation.",
      "Improve CI/CD reliability for connected-car software.",
    ],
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
    bullets: ["Teach software development fundamentals and mentor master's students through their final projects."],
    current: true,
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
    bullets: [
      "Built in-vehicle web apps for commerce and user onboarding, plus a shared vehicle-signal framework adopted by 30 developers.",
    ],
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
    bullets: [
      "Owned a Chromium and JavaScript-based embedded web platform, coordinating architecture, integrations, suppliers, and test automation.",
    ],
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
    bullets: [
      "Built web applications and database automation to streamline manufacturing, production management, and logistics workflows.",
    ],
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

export const currentStack: StackTechnology[] = [
  { name: "Kotlin", logos: ["/images/skills/kotlin.svg"] },
  { name: "Python", logos: ["/images/skills/python.svg"] },
  { name: "TypeScript", logos: ["/images/skills/typescript.svg"] },
  { name: "JavaScript", logos: ["/images/skills/javascript.svg"] },
  { name: "NodeJS", logos: ["/images/skills/node-js.svg"] },
  { name: "Angular", logos: ["/images/skills/angular.svg"] },
  { name: "Docker", logos: ["/images/skills/docker.svg"] },
  { name: "AWS", logos: ["/images/skills/aws.svg"] },
  { name: "Android", logos: ["/images/skills/android.svg"] },
  { name: "Linux", logos: ["/images/skills/linux.svg"] },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & runtimes",
    skills: [
      { name: "Python", icon: "Py", logo: "/images/skills/python.svg", url: "https://docs.python.org/3/" },
      { name: "JavaScript", icon: "JS", logo: "/images/skills/javascript.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", icon: "TS", logo: "/images/skills/typescript.svg", url: "https://www.typescriptlang.org/docs/" },
      { name: "Kotlin", icon: "Kt", logo: "/images/skills/kotlin.svg", url: "https://kotlinlang.org/docs/home.html" },
      { name: "Java", icon: "Jv", logo: "/images/skills/java.svg", url: "https://docs.oracle.com/en/java/" },
      { name: "Bash", icon: "Sh", logo: "/images/skills/bash.svg", url: "https://www.gnu.org/software/bash/manual/" },
      { name: "SQL", icon: "SQL", logo: "/images/skills/postgresql.svg", url: "https://www.postgresql.org/docs/current/sql.html" },
      { name: "Visual Basic", icon: "VB", logo: "/images/skills/dotnet.svg", url: "https://learn.microsoft.com/en-us/dotnet/visual-basic/" },
      { name: "Node.js", icon: "Node", logo: "/images/skills/node-js.svg", url: "https://nodejs.org/docs/latest/api/" },
      { name: "V8", icon: "V8", logo: "/images/skills/v8.svg", url: "https://v8.dev/docs" },
      { name: "Chromium", icon: "Chr", logo: "/images/skills/chromium.svg", url: "https://www.chromium.org/developers/" },
      { name: "Angular", icon: "Ng", logo: "/images/skills/angular.svg", url: "https://angular.dev/overview" },
      { name: "jQuery", icon: "JQ", logo: "/images/skills/jquery.svg", url: "https://api.jquery.com/" },
      { name: "Web APIs", icon: "API", url: "https://developer.mozilla.org/en-US/docs/Web/API" },
    ],
  },
  {
    title: "Platforms & operating systems",
    skills: [
      { name: "Android", icon: "A", logo: "/images/skills/android.svg", url: "https://developer.android.com/docs" },
      { name: "Android Automotive OS", icon: "AAOS", logo: "/images/skills/android.svg", url: "https://source.android.com/docs/automotive" },
      { name: "AOSP", icon: "AOSP", logo: "/images/skills/android.svg", url: "https://source.android.com/" },
      { name: "Linux", icon: "Lx", logo: "/images/skills/linux.svg", url: "https://www.kernel.org/doc/html/latest/" },
    ],
  },
  {
    title: "Cloud & CI/CD",
    skills: [
      { name: "AWS", icon: "AWS", logo: "/images/skills/aws.svg", url: "https://docs.aws.amazon.com/" },
      { name: "Docker", icon: "Dk", logo: "/images/skills/docker.svg", url: "https://docs.docker.com/" },
      { name: "CI/CD", icon: "CI", logo: "/images/skills/github-actions.svg", url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions" },
      { name: "Bamboo", icon: "Bm", logo: "/images/skills/bamboo.svg", url: "https://confluence.atlassian.com/bamboo/bamboo-documentation-289276764.html" },
      { name: "Jenkins", icon: "J", logo: "/images/skills/jenkins.svg", url: "https://www.jenkins.io/doc/" },
      { name: "GitHub Actions", icon: "GH", logo: "/images/skills/github-actions.svg", url: "https://docs.github.com/en/actions" },
    ],
  },
  {
    title: "Tooling & AI",
    skills: [
      { name: "Git", icon: "Git", logo: "/images/skills/git.svg", url: "https://git-scm.com/doc" },
      { name: "Gradle", icon: "Gr", logo: "/images/skills/gradle.svg", url: "https://docs.gradle.org/current/userguide/userguide.html" },
      { name: "ADB", icon: "ADB", logo: "/images/skills/android.svg", url: "https://developer.android.com/tools/adb" },
      { name: "Automated testing", icon: "Test", url: "https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/testing-with-github-actions" },
      { name: "REST APIs", icon: "REST", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
      { name: "GitHub Copilot", icon: "Cop", logo: "/images/skills/github-copilot.svg", url: "https://docs.github.com/en/copilot" },
      { name: "Claude", icon: "Cl", logo: "/images/skills/claude.svg", url: "https://docs.anthropic.com/" },
      { name: "MCP", icon: "MCP", logo: "/images/skills/mcp.svg", url: "https://modelcontextprotocol.io/introduction" },
      { name: "LLMs", icon: "LLM", url: "https://huggingface.co/docs/transformers/index" },
      { name: "AI coding agents", icon: "AI", url: "https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent" },
      { name: "AI-assisted engineering workflows", icon: "AI", url: "https://docs.github.com/en/copilot" },
    ],
  },
];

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
