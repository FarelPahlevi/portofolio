import cvFile from "../assets/cv/Farel-Pahlevi-Azhar-CV.pdf";
import systemAnalysisBlueprintPdf from "../assets/documents/A-PSSI-SMK-GUMELAR.pdf";
import healthyfoodBeranda from "../assets/projects/healthyfood-beranda.jpg";
import healthyfoodMenu from "../assets/projects/healthyfood-menu.jpg";
import healthyfoodOrder from "../assets/projects/healthyfood-pesan-sekarang.jpg";
import healthyfoodConsultation from "../assets/projects/healthyfood-konsultasi.jpg";
import travindoBeranda from "../assets/projects/travindo-beranda.jpg";
import travindoPackages from "../assets/projects/travindo-paket-wisata.jpg";
import travindoPackageDetail from "../assets/projects/travindo-contoh-paket-wisata.jpg";
import bnspSystemAnalystPdf from "../assets/certificates/bnbp-system-analyst.pdf";
import bnspSystemAnalystImage from "../assets/certificates/bnbp-system-analyst.webp";
import cazhAcademyPdf from "../assets/certificates/cazh-academy.pdf";
import cazhAcademyImage from "../assets/certificates/cazh-academy.webp";
import industryVisitPdf from "../assets/certificates/kunjungan-industri.pdf";
import industryVisitImage from "../assets/certificates/kunjungan-industri.webp";
import msibParticipationPdf from "../assets/certificates/kepesertaan-msib.pdf";
import msibParticipationImage from "../assets/certificates/kepesertaan-msib.webp";
import uiuxMsibPdf from "../assets/certificates/uiux-msib.pdf";
import uiuxMsibImage from "../assets/certificates/uiux-msib.webp";

export const CV_PATH = cvFile;

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/farel-pahlevi-915181252/",
  instagram: "https://instagram.com/farelpahlevii",
  email: "mailto:farelpahleviazhar@gmail.com",
};

export const PROJECT_CATEGORIES = [
  {
    label: "System Analysis",
    focus: "Requirements & process flow",
  },
  {
    label: "UI/UX Design",
    focus: "Research & Figma prototype",
  },
  {
    label: "Web WordPress",
    focus: "WordPress pages & content",
  },
];

export const PROJECTS = [
  {
    slug: "information-systems-strategic-planning",
    figure: "FIG. 01",
    category: "System Analysis",
    kicker: "System Analyst Project",
    org: "SMK PGRI Gumelar",
    period: "Oct 2025 - Jun 2026",
    role: "System Analyst",
    title: "Information Systems Strategic Planning",
    visualTitle: "Strategic Planning",
    description:
      "An information systems strategic planning project focused on understanding the organization's existing systems, business processes, and future information system needs.",
    responsibilities: [
      "Analyzed existing information systems and business processes.",
      "Identified information system requirements.",
      "Evaluated organizational system needs.",
      "Developed an information systems strategic plan.",
      "Created recommendations aligned with organizational needs.",
    ],
    tags: [
      "System Analysis",
      "Business Process Analysis",
      "Information Systems Planning",
      "Requirements Analysis",
    ],
    tools:
      "System analysis documentation, information systems strategic planning, business process analysis, and blueprint document.",
    background:
      "SMK PGRI Gumelar needed a structured analysis of existing information systems, business processes, and future system needs to support operational and strategic objectives.",
    process:
      "Analyzed the current condition, identified information system needs, organized findings into planning documentation, and produced recommendations aligned with organizational priorities.",
    result:
      "Delivered an information systems strategic planning blueprint as a documentation-based System Analyst project.",
    learnings:
      "System Analyst work can be presented strongly through documents such as requirements, process analysis, planning, and recommendations, not only through application screenshots.",
    evidence: [
      {
        type: "PDF Document",
        label: "View System Analysis Blueprint",
        href: systemAnalysisBlueprintPdf,
        note: "A PSSI SMK Gumelar blueprint document.",
      },
    ],
  },
  {
    slug: "rentigo-prototype",
    figure: "FIG. 02",
    category: "UI/UX Design",
    kicker: "Figma Design",
    org: "Kelompok 1A Lingkaran",
    period: "Sep - Dec 2024",
    role: "UI/UX Designer",
    title: "Rentigo Application Prototype",
    visualTitle: "Rentigo",
    description:
      "A Figma-based UI/UX project focused on designing the Rentigo application prototype as a separate design output.",
    responsibilities: [
      "Created interface layouts in Figma.",
      "Prepared the main prototype page for design review.",
      "Organized design flows and screens into a usable prototype reference.",
    ],
    tags: ["Figma", "Prototype", "UI/UX Design"],
    tools: "Figma, prototype page, interface layout, and interaction flow.",
    background:
      "This is a separate Figma design file from the other UI/UX works.",
    process:
      "Structured the application screens, prepared prototype navigation, and used Figma as the main design and presentation tool.",
    result:
      "Delivered a dedicated Rentigo prototype file that can be opened directly for design review.",
    learnings:
      "Clear page direction matters when a Figma file has multiple pages or frames, so the portfolio points reviewers to the main page.",
    evidence: [
      {
        type: "Figma",
        label: "Open Rentigo Prototype",
        href: "https://www.figma.com/design/t1NP21BlKymfWh4CKUqJS4/Kelompok-1A-Lingkaran?node-id=0-1&p=f&t=EFtMHm7tOYzlYCl8-0",
      },
    ],
  },
  {
    slug: "codenet-academy-ui-design",
    figure: "FIG. 03",
    category: "UI/UX Design",
    kicker: "Figma Design",
    org: "Featured Codenet Academy",
    period: "Sep - Dec 2024",
    role: "UI/UX Designer",
    title: "Codenet Academy UI Design",
    visualTitle: "Codenet",
    description:
      "A separate Figma UI design project for Codenet Academy, focused on interface composition and visual design structure.",
    responsibilities: [
      "Designed UI screens in Figma.",
      "Built visual structure.",
      "Maintained layout consistency and readable interface hierarchy.",
    ],
    tags: ["Figma", "UI Design", "Visual Interface"],
    tools: "Figma, visual layout, and interface composition.",
    background:
      "This file is a separate UI design reference from the Rentigo and Capstone projects.",
    process:
      "Arranged interface sections, refined visual hierarchy, and prepared the design file as a UI-focused portfolio proof.",
    result:
      "Delivered a dedicated Codenet Academy UI design file that can be reviewed.",
    learnings:
      "Separating UI-focused work from prototype-focused work helps recruiters understand the specific type of design contribution.",
    evidence: [
      {
        type: "Figma",
        label: "Open Codenet UI Design",
        href: "https://www.figma.com/design/sA25YRcRGMqfdiFFKqLtOZ/Featured-Codenet-Academy?node-id=52-2&p=f&t=QvQbsozisGYtgPHE-0",
      },
    ],
  },
  {
    slug: "capstone-project-uiux",
    figure: "FIG. 04",
    category: "UI/UX Design",
    kicker: "Figma Design",
    org: "Capstone Project",
    period: "Sep - Dec 2024",
    role: "UI/UX Designer",
    title: "Capstone Project UI/UX Design",
    visualTitle: "Capstone",
    description:
      "A separate capstone Figma project that presents UI/UX design work.",
    responsibilities: [
      "Created design screens for the capstone project.",
      "Prepared the main design reference.",
      "Translated project requirements into visual interface output.",
    ],
    tags: ["Figma", "Capstone", "UI/UX Design"],
    tools: "Figma, interface design, and capstone design documentation.",
    background:
      "This capstone file is a separate design project from the other Figma files.",
    process:
      "Defined the design direction, arranged the main UI screens, and prepared the Figma file for portfolio review.",
    result:
      "Delivered a capstone UI/UX design file that can be opened directly from the portfolio.",
    learnings:
      "A design portfolio is stronger when each file is treated as its own project with a clear page reference and contribution summary.",
    evidence: [
      {
        type: "Figma",
        label: "Open Capstone Project",
        href: "https://www.figma.com/design/zLOJsq6l9ybDAU4Tlc4uql/Capstone-Project?node-id=0-1&p=f&t=nCEkeRBkLvLIwlCz-0",
      },
    ],
  },
  {
    slug: "healthyfood-catering-wordpress",
    figure: "FIG. 05",
    category: "Web WordPress",
    kicker: "WordPress Project",
    org: "Heysausa Healthy Bowls & More",
    period: "Jan - Feb 2025",
    role: "Web Developer Intern",
    title: "Healthyfood Catering Website",
    visualTitle: "Healthyfood",
    description:
      "A WordPress website project for a healthy catering service, covering landing page, menu, order form, and consultation pages.",
    responsibilities: [
      "Implemented the homepage and menu presentation pages.",
      "Built order and consultation page layouts based on service needs.",
      "Organized page content, navigation, and call-to-action sections in WordPress.",
    ],
    tags: [
      "WordPress",
      "Landing Page",
      "Menu Page",
      "Order Flow",
    ],
    tools:
      "WordPress, page builder layout, menu content, order form page, consultation page, and responsive page composition.",
    background:
      "Healthyfood needed a service website to present catering packages, menu information, ordering flow, and consultation contact points in a clear customer-facing format.",
    process:
      "Structured the main pages, arranged food package content, placed call-to-action sections, and prepared separate pages for menu, order, and consultation needs.",
    result:
      "Delivered a WordPress website presentation with homepage, menu, order, and consultation screens documented through portfolio screenshots.",
    learnings:
      "WordPress project evidence can stay useful even after hosting ends when the page flows, screenshots, and implementation scope are documented clearly.",
    evidence: [
      {
        type: "Screenshot",
        label: "Homepage Screenshot",
        href: healthyfoodBeranda,
        note: "Healthyfood homepage and menu sections.",
      },
      {
        type: "Screenshot",
        label: "Menu Page Screenshot",
        href: healthyfoodMenu,
        note: "Menu package page and food package listing.",
      },
      {
        type: "Screenshot",
        label: "Order Page Screenshot",
        href: healthyfoodOrder,
        note: "Order form and service explanation page.",
      },
      {
        type: "Screenshot",
        label: "Consultation Page Screenshot",
        href: healthyfoodConsultation,
        note: "Consultation contact page.",
      },
      {
        type: "Certificate",
        label: "Web Developer Internship Certificate",
        href: cazhAcademyPdf,
        note: "Supporting internship evidence.",
      },
    ],
  },
  {
    slug: "global-travindo-wordpress",
    figure: "FIG. 06",
    category: "Web WordPress",
    kicker: "WordPress Project",
    org: "Global Travindo Tour and Travel",
    period: "Jan - Feb 2025",
    role: "Web Developer Intern",
    title: "Global Travindo Travel Website",
    visualTitle: "Travindo",
    description:
      "A WordPress travel website project for presenting tour packages, popular destinations, legal information, and request trip content.",
    responsibilities: [
      "Implemented destination and package pages in WordPress.",
      "Arranged travel content, image sections, and call-to-action blocks.",
      "Structured pages for package overview and detailed package examples.",
    ],
    tags: [
      "WordPress",
      "Travel Website",
      "Package Pages",
      "Content Layout",
    ],
    tools:
      "WordPress, page layout, tourism content structure, destination cards, package pages, and visual content arrangement.",
    background:
      "Global Travindo needed a travel website presentation to introduce destinations, tour package categories, company credibility, and trip request options.",
    process:
      "Built page sections for homepage storytelling, popular destinations, travel package overview, package detail examples, and request trip calls to action.",
    result:
      "Delivered a WordPress website presentation documented through homepage, package overview, and package detail screenshots.",
    learnings:
      "Travel websites need strong visual hierarchy because users compare destinations through imagery, package labels, and trust-building content.",
    evidence: [
      {
        type: "Screenshot",
        label: "Homepage Screenshot",
        href: travindoBeranda,
        note: "Global Travindo homepage and destination sections.",
      },
      {
        type: "Screenshot",
        label: "Package Overview Screenshot",
        href: travindoPackages,
        note: "Travel package overview page.",
      },
      {
        type: "Screenshot",
        label: "Package Detail Screenshot",
        href: travindoPackageDetail,
        note: "Bali/Lombok package detail and destination examples.",
      },
      {
        type: "Certificate",
        label: "Web Developer Internship Certificate",
        href: cazhAcademyPdf,
        note: "Supporting internship evidence.",
      },
    ],
  },
];

export const SKILLS = [
  {
    index: "01",
    title: "System Analysis",
    items: [
      "Requirements Analysis",
      "Business Process Analysis",
      "Business Process Modeling",
      "BPMN",
      "Use Case Design",
      "Flowchart Design",
      "Requirements Documentation",
      "Information Systems Planning",
    ],
  },
  {
    index: "02",
    title: "UI/UX Design",
    items: [
      "Wireframing",
      "Prototyping",
      "User-Centered Design",
      "UX Research",
      "Usability Testing",
      "User Interface Design",
    ],
  },
  {
    index: "03",
    title: "Tools",
    items: ["Bizagi", "Figma", "Canva", "Microsoft Word"],
  },
  {
    index: "04",
    title: "Professional Skills",
    items: [
      "Communication",
      "Teamwork & Collaboration",
      "Adaptability",
      "Time Management",
      "Problem Solving",
      "Coordination",
    ],
  },
];

export const LANGUAGES = [
  {
    name: "Indonesian",
    level: "Native / Bilingual Proficiency",
  },
  {
    name: "English",
    level: "Intermediate",
  },
];

export const EXPERIENCE = [
  {
    period: "January 2025 - February 2025",
    role: "Web Developer Intern",
    org: "PT Cazh Academy, Purwokerto",
    description:
      "Developed website pages and implemented features based on project requirements while ensuring the website functioned according to the expected specifications.",
  },
  {
    period: "September 2024 - December 2024",
    role: "UI/UX Designer - Certified Independent Study",
    org: "PT Lingkaran Edukasi Kreatif (MBKM)",
    description:
      "Conducted UX research and usability testing, created wireframes and interface designs using Figma, and developed interactive prototypes as part of the final application project.",
  },
];

export const ORGANIZATIONS = [
  {
    role: "HRD Division",
    org: "Information Systems Student Association",
    period: "2023 / 2024",
    description:
      "Supported member recruitment, engagement, training, and development activities within the organization.",
  },
  {
    role: "Event Equipment Coordinator",
    org: "Information Systems Dies Natalis",
    period: "Aug - Dec 2023",
    description:
      "Coordinated equipment availability and distribution to support event operations and ensured team responsibilities were completed according to the event plan.",
  },
  {
    role: "Leader",
    org: "PKM Sharing Work Program",
    period: "January 2024",
    description:
      "Organized and planned event activities while coordinating team responsibilities.",
  },
  {
    role: "Industry Visit Coordinator - Bali",
    org: "Information Systems Student Association",
    period: "February 2024",
    description:
      "Managed schedules, participant coordination, and communication with host organizations to support smooth execution.",
  },
];

export const FEATURED_CERTIFICATION = {
  title: "National Professional Certification - System Analyst",
  issuer: "BNSP",
  date: "June 2026",
  image: bnspSystemAnalystImage,
  file: bnspSystemAnalystPdf,
  summary:
    "National competency certification aligned with Farel's main career track in system analysis.",
  skills: ["System Analyst", "Requirements", "Documentation"],
};

export const CERTIFICATIONS = [
  {
    title: "Web Developer Internship Certificate",
    issuer: "PT Cazh Academy",
    date: "February 2025",
    image: cazhAcademyImage,
    file: cazhAcademyPdf,
    summary:
      "Internship certificate for website development work, implementation, and feature delivery.",
    skills: ["Web Development", "Implementation", "Internship"],
  },
  {
    title: "UI/UX Design",
    issuer: "PT Lingkaran Edukasi Kreatif",
    date: "December 2024",
    image: uiuxMsibImage,
    file: uiuxMsibPdf,
    summary:
      "UI/UX design credential from the Certified Independent Study Program, covering research, wireframes, and prototypes.",
    skills: ["UI/UX Design", "Figma", "Prototyping"],
  },
  {
    title: "Certified Independent Study Program Batch 7",
    issuer: "Kampus Merdeka",
    date: "December 2024",
    image: msibParticipationImage,
    file: msibParticipationPdf,
    summary:
      "Program completion certificate from Kampus Merdeka for MSIB Batch 7.",
    skills: ["MSIB", "Teamwork", "Project Based Learning"],
  },
  {
    title: "Coordinator Visit Certificate",
    issuer: "Information Systems Student Association",
    date: "February 2024",
    image: industryVisitImage,
    file: industryVisitPdf,
    summary:
      "Certificate for coordinating the Information Systems industry visit program in Bali.",
    skills: ["Coordinator Visit", "Coordination", "Communication"],
  },
];

export const ADDITIONAL_LEARNING = [
  "Sustainable Business Growth Strategy Seminar - June 2024",
  "International Guest Lecture Seminar - March 2024",
  "Dicoding - June 2023",
];
