// Central, editable site content. Update text here instead of inside components.

export const brand = {
  name: "NEFRANDO",
  positioning: "Digital Product Builder & Creative Entrepreneur",
  logo: {
    // Cropped transparent brand mark used in the header and favicon.
    mark: "/images/branding/nefrando-mark.png",
    markWidth: 192,
    markHeight: 174,
  },
};

export type NavLink = { label: string; href: string };

// Section links start with "/" so they also work from project pages (on the home page they just scroll).
export const navLinks: NavLink[] = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const headerCta: NavLink = { label: "Get in Touch", href: "/#contact" };

export const hero = {
  kicker: "Digital Product Builder & Creative Entrepreneur",
  // Each entry is one headline line; `accent` lines render in orange.
  headline: [
    { text: "Building", accent: false },
    { text: "Digital", accent: true },
    { text: "Products", accent: false },
    { text: "& Creative", accent: false },
    { text: "Solutions.", accent: true },
  ],
  description:
    "A digital product builder, developer, and creative entrepreneur who turns ideas into useful products, systems, and stories.",
  primaryCta: { label: "Explore Projects", href: "/#projects" },
  secondaryCta: { label: "About Me", href: "/#about" },
  image: {
    src: "/images/hero/hero-builder.webp",
    width: 1254,
    height: 1254,
    alt: "Flat illustration of a young developer at his desk, coding on a large monitor beside a laptop, desk lamp, plants and shelves.",
  },
  footnote: "Apps · Creative tools · Business systems · Stories",
};

export type ProcessStep = {
  number: string;
  title: string;
  text: string;
  image: { src: string; width: number; height: number; alt: string };
};

// "My Creative Process". The illustrations already contain the number, title and line as artwork;
// the same text is kept here for screen readers and search engines.
export const processSection = {
  label: "How I work",
  heading: [
    { text: "My creative", accent: false },
    { text: "process.", accent: true },
  ],
  intro: "How I approach building digital products, from the first sketch to launch.",
  flow: "Design → Build → Ship",
  steps: [
    {
      number: "01",
      title: "Design",
      text: "Shape the interface and user experience.",
      image: {
        src: "/images/process/process-design.webp",
        width: 1672,
        height: 941,
        alt: "Illustration of the developer sketching a layout on screen, with wireframes pinned to the wall.",
      },
    },
    {
      number: "02",
      title: "Build",
      text: "Turn designs into useful working products.",
      image: {
        src: "/images/process/process-build.webp",
        width: 1672,
        height: 941,
        alt: "Illustration of a laptop running code with a build progress bar, a flow diagram on the wall and a sleeping cat on the desk.",
      },
    },
    {
      number: "03",
      title: "Ship",
      text: "Launch, learn, and improve.",
      image: {
        src: "/images/process/process-ship.webp",
        width: 1671,
        height: 941,
        alt: "Illustration of a rocket launching from a laptop screen beside a checklist and a rising analytics chart.",
      },
    },
  ] satisfies ProcessStep[],
};

// "About Me". Text comes from the owner's brief; edit freely, but keep it factual.
export const about = {
  label: "About me",
  heading: [
    { text: "Behind the", accent: false },
    { text: "builds.", accent: true },
  ],
  lead: "I'm Nefrando, a digital product builder who enjoys turning ideas into practical digital experiences.",
  body: "I enjoy working across software development, creative technology, digital business, and content creation.",
  interestsTitle: "What I enjoy",
  interests: [
    "Building useful applications",
    "Exploring new technologies",
    "Designing digital experiences",
    "Developing creative tools",
    "Creating operational systems",
    "Experimenting with new ideas",
  ],
  quote: "I don't just explore ideas. I build things.",
  portrait: {
    src: "/images/about/nefrando-portrait.webp",
    width: 1199,
    height: 1312,
    alt: "Illustrated portrait of Nefrando, smiling, in a dark sweater against an orange circle.",
  },
};

// Contact details. Fill these in; any left empty are hidden on the live site
// (while running `npm run dev` a small dashed reminder shows where each one goes).
export const contact = {
  email: "taurus.nefrando@gmail.com", // e.g. "hello@yourdomain.com" (the Get in Touch button opens an email to it)
  githubUrl: "https://github.com/taurusnef", // e.g. "https://github.com/your-username"
  linkedinUrl: "https://www.linkedin.com/in/nefrando-taurus-b125259a", // e.g. "https://www.linkedin.com/in/your-profile"
  instagramUrl: "https://www.instagram.com/nefrando/",
};

export const contactSection = {
  label: "Contact",
  heading: [
    { text: "Let's build", accent: false },
    { text: "something", accent: false },
    { text: "together.", accent: true },
  ],
  text: ["Have an idea, collaboration, or just want to say hi?", "I'd love to hear from you."],
};

export const footer = {
  tagline: "I don't just explore ideas. I build things.",
};
