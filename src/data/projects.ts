// Central project data. Add a project by appending an object; the carousel and (Stage 4) detail pages read from here.
// Only facts the owner supplied are filled in. Leave a field undefined rather than guessing.

export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string; // URL: /projects/<slug>
  name: string;
  category: string;
  summary: string; // short description for the card and the page intro
  tags: string[]; // technologies, or topic tags where no stack applies
  tagsAreTopics?: boolean; // true when tags are topics, not technologies (page shows "Topics")
  focus?: string[]; // "Key features & focus" list on the detail page

  // Detail page: every section below appears only when filled in. Leave undefined rather than guessing.
  overview?: string[]; // longer description paragraphs (the Overview section appears only when set)
  problem?: string; // the problem the project addresses
  objectives?: string[];
  process?: { title: string; text: string }[]; // development process steps
  notes?: string[]; // development notes
  status?: string; // e.g. "Live", "In development", "Paused"
  liveUrl?: string;
  githubUrl?: string;
  thumbnail?: ProjectImage; // put files in /public/images/projects/<slug>/; without one, a designed cover is shown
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
      "A Japanese language learning platform designed to help learners study Japanese through structured lessons, vocabulary, exercises, and learning progress tracking.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    focus: [
      "JLPT N5–N4",
      "Structured learning modules",
      "Vocabulary and exercises",
      "Progress tracking",
      "Japanese learning experience",
    ],
  },
  {
    slug: "storybatch",
    name: "StoryBatch Studio",
    category: "Creative Technology",
    summary:
      "A web-based tool for processing and preparing product images in bulk for digital catalogs and social media.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    focus: [
      "Bulk image upload",
      "Background processing",
      "Image zoom and positioning",
      "Custom canvas backgrounds",
      "Instagram Story 9:16 layout",
      "Editable text elements",
    ],
  },
  {
    slug: "phoebe",
    name: "Phoebe English World",
    category: "Mobile Application",
    summary:
      "An interactive English learning game for young children featuring animated characters, vocabulary activities, audio, and interactive gameplay.",
    tags: ["Flutter", "Dart", "Flame", "Flame Audio"],
  },
  {
    slug: "omisora",
    name: "Omisora.JPN",
    category: "Digital Business & Operations",
    summary: "A Japan-to-Indonesia shopping and forwarding business supported by digital operational workflows.",
    tags: ["AppSheet", "Google Sheets", "Productivity tools"],
    focus: [
      "Product catalogs",
      "Inventory management",
      "Order tracking",
      "Customer operations",
      "Pricing systems",
      "Business automation",
    ],
  },
  {
    slug: "sciplora",
    name: "SciPlora",
    category: "Content & Media",
    summary:
      "A creative media project focused on educational storytelling, science, exploration, and knowledge-based content.",
    tags: ["Educational storytelling", "Science", "Exploration"],
    tagsAreTopics: true,
  },
  {
    slug: "other-projects",
    name: "Other Projects",
    category: "Research & Experiments",
    summary:
      "A collection of supporting experiments, product research, catalog production, automation, and other digital initiatives.",
    tags: ["Experiments", "Product research", "Automation"],
    tagsAreTopics: true,
  },
];
