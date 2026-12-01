// Central project data. Add a project by appending an object; the carousel and detail pages read from here.
// Project descriptions and links are based on the owner's projects and supplied live URLs.

export type ProjectImage = { src: string; width: number; height: number; alt: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tags: string[];
  tagsAreTopics?: boolean;
  focus?: string[];
  overview?: string[];
  problem?: string;
  objectives?: string[];
  process?: { title: string; text: string }[];
  notes?: string[];
  status?: string;
  links?: ProjectLink[];
  thumbnail?: ProjectImage;
  screenshots?: (ProjectImage & { caption?: string })[];
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectsSection = {
  label: "Selected work",
  heading: [
    { text: "My", accent: false },
    { text: "projects.", accent: true },
  ],
  intro: "A collection of digital products, businesses, and creative projects I've built.",
};

export const projects: Project[] = [
  {
    slug: "jpnlearning",
    name: "JPNLearning",
    category: "Web Application",
    summary:
      "A structured Japanese-learning platform that guides learners through organized lessons, vocabulary, exercises, and learning progress, with a focus on the JLPT N5–N4 journey.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    focus: [
      "JLPT N5–N4 learning path",
      "Structured learning modules",
      "Vocabulary and practice exercises",
      "Learning progress tracking",
      "A focused Japanese-learning experience",
    ],
    links: [
      { label: "Open JPNLearning", href: "https://jpnlearning.vercel.app/" },
    ],
    thumbnail: {
      src: "/images/projects/jpnlearning/jpn-home.webp",
      width: 1440,
      height: 899,
      alt: "JPNLearning home page: the heading 'Belajar bahasa Jepang, selangkah demi selangkah', a hiragana card for あ, and lesson, progress and daily-mission panels.",
    },
    screenshots: [
      {
        src: "/images/projects/jpnlearning/jpn-home.webp",
        width: 1440,
        height: 899,
        alt: "JPNLearning home page with the learning dashboard: lessons available, completed lessons, average score, daily mission and streak.",
        caption: "Home: learning dashboard with daily mission and streak",
      },
      {
        src: "/images/projects/jpnlearning/jpn-kana.webp",
        width: 1440,
        height: 899,
        alt: "JPNLearning Kana Master page: choose Hiragana or Katakana, then pick character groups such as basic kana, dakuten and kana combinations.",
        caption: "Kana Master: Hiragana and Katakana practice by character group",
      },
    ],
  },
  {
    slug: "storybatch",
    name: "StoryBatch Studio",
    category: "Creative Technology",
    summary:
      "A browser-based creative tool for preparing product images for catalogs and social media, with bulk uploads, image positioning, canvas backgrounds, and editable text layouts.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    focus: [
      "Bulk image upload",
      "Background cleanup and preparation",
      "Image zoom and positioning",
      "Custom canvas backgrounds",
      "Instagram Story 9:16 layouts",
      "Editable text elements",
    ],
    links: [
      { label: "Open StoryBatch Studio", href: "https://storybatch-studio.vercel.app/" },
    ],
    thumbnail: {
      src: "/images/projects/storybatch/storybatch-editor.webp",
      width: 1440,
      height: 899,
      alt: "StoryBatch Studio editor: photo upload panel, a 9:16 story canvas, and design controls for zoom, canvas colour, templates and text.",
    },
    screenshots: [
      {
        src: "/images/projects/storybatch/storybatch-editor.webp",
        width: 1440,
        height: 899,
        alt: "StoryBatch Studio three-panel editor: photos, Instagram Story canvas and story design settings with four templates.",
        caption: "Editor: photo list, 9:16 story canvas and batch design controls",
      },
    ],
  },
  {
    slug: "phoebe",
    name: "Phoebe English World",
    category: "Mobile Application",
    summary:
      "A Flutter-based English-learning game for young children. It uses playful 2D characters, animated scenes, vocabulary activities, and audio interactions to make early English practice feel like play.",
    tags: ["Flutter", "Dart", "Flame", "Flame Audio", "flutter_tts", "speech_to_text"],
    focus: [
      "Playful 2D animated characters",
      "Interactive vocabulary activities",
      "Audio-led learning and listening",
      "Text-to-speech and speech interaction experiments",
      "A child-friendly, game-based learning experience",
    ],
    notes: [
      "Built as a mobile learning-game project, with interactive scenes and character-based activities.",
    ],
  },
  {
    slug: "omisora",
    name: "Omisora.JPN",
    category: "Digital Business & Operations",
    summary:
      "A Japan-to-Indonesia personal-shopping and baggage-forwarding service supported by digital operations and a customer-facing order portal. Customers can look up an order to review its status, items, payment summary, trip details, shipping updates, and baggage information.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AppSheet", "Google Sheets"],
    focus: [
      "Customer order lookup by Order ID",
      "Order status and timeline",
      "Payment summary and remaining balance",
      "Trip, item, and shipping information",
      "Baggage details for baggage orders",
      "Product catalog, inventory, and customer operations",
    ],
  },
  {
    slug: "invoice-studio",
    name: "Invoice Studio",
    category: "Web Application",
    summary:
      "A browser-based invoice maker for creating and customizing professional invoices, managing business and bank details, calculating totals, and preparing print-ready PDF invoices.",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    focus: [
      "Invoice dashboard with search and status filters",
      "Built-in templates and a custom template builder",
      "Business profile, logo, and multiple bank accounts",
      "Automatic subtotal, discount, tax, shipping, and balance calculations",
      "IDR, USD, and JPY currency support",
      "A4 invoice layout and print-to-PDF workflow",
    ],
    notes: [
      "This MVP stores invoice data in the current browser using local storage. It does not yet include user accounts or cloud synchronization.",
    ],
    links: [
      { label: "Open Invoice Studio", href: "https://invoice-studio-opal.vercel.app/" },
    ],
    thumbnail: {
      src: "/images/projects/invoice-studio/invoice-editor.webp",
      width: 1440,
      height: 899,
      alt: "Invoice Studio editor: invoice details form on the left and a live A4 invoice preview on the right.",
    },
    screenshots: [
      {
        src: "/images/projects/invoice-studio/invoice-editor.webp",
        width: 1440,
        height: 899,
        alt: "Invoice Studio new-invoice screen with invoice number, currency, dates, template and client fields beside a live invoice preview.",
        caption: "Invoice editor with live preview",
      },
      {
        src: "/images/projects/invoice-studio/invoice-desktop.webp",
        width: 1440,
        height: 899,
        alt: "Invoice Studio dashboard with totals for all, paid, unpaid and overdue invoices, recent invoices and the active template.",
        caption: "Dashboard: invoice totals, recent invoices and active template",
      },
    ],
  },
  {
    slug: "sciplora",
    name: "SciPlora",
    category: "Content & Media",
    summary:
      "An educational media project built around science, exploration, and knowledge-based storytelling, shared through video content for curious learners.",
    tags: ["Educational storytelling", "Science", "Exploration", "Video content"],
    tagsAreTopics: true,
    links: [
      { label: "Watch SciPlora on YouTube", href: "https://www.youtube.com/@SciPlora" },
    ],
  },
  {
    slug: "other-projects",
    name: "Other Projects",
    category: "Research & Experiments",
    summary:
      "A collection of smaller experiments and supporting work across digital tools, workflow automation, product research, and visual catalog production.",
    tags: ["Experiments", "Product research", "Automation", "Visual content"],
    tagsAreTopics: true,
  },
];
