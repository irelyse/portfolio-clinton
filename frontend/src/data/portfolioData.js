export const profile = {
  greeting: "Hello, I'm",
  firstName: "NSENGIYUMVA",
  lastName: "CLINTON",
  role: "COMPUTER SYSTEM & ARCHITECTURE",
  tagTop: "COMPUTER SYSTEM",
  tagBottom: "ARCHITECTURE",
  availableBadge: "AVAILABLE FOR FREELANCE",
  description:
    "Specialized in computer systems and architecture. Passionate about system engineering, computer hardware-software architecture, and building reliable modern digital solutions.",
  availability: "AVAILABLE WORLDWIDE",
  photo: "/assets/img/hero.png",
};

export const stats = [
  { value: "1", label: "Years\nExperience" },
  { value: "4", label: "Projects\nCompleted" },
  { value: "2", label: "Happy\nClients" },
];

export const projects = [
  {
    number: "01",
    title: "RISC-V PIPELINE ARCH",
    category: "CPU MICROARCHITECTURE & SIMULATION",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    link: "#",
  },
  {
    number: "02",
    title: "DISTRIBUTED NODE CLUSTER",
    category: "SYSTEM INFRASTRUCTURE & NETWORKING",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    link: "#",
  },
  {
    number: "03",
    title: "SYS-CACHE & CONTROLLER",
    category: "HARDWARE-SOFTWARE ARCHITECTURE",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80",
    link: "#",
  },
];

export const education = [
  {
    degree: "Computer System and Architecture",
    place: "Technical & Computer Studies",
    duration: "Certified",
  },
];

export const skills = [
  "Computer Systems",
  "Computer Architecture",
  "Hardware & Networking",
  "System Troubleshooting",
  "HTML",
  "CSS",
  "JavaScript",
  "ReactJs",
  "MySql",
  "NodeJs",
  "ExpressJs",
  "RestAPI",
];

// Icon key lucide-react ke icon name se match karta hai (WorkProcess.jsx me use hota hai)
export const workProcess = [
  {
    number: "01",
    title: "DISCOVER",
    icon: "Search",
    description: "Understanding goals, audience, and project requirements.",
  },
  {
    number: "02",
    title: "IDEATE",
    icon: "Lightbulb",
    description: "Planning, wireframing, and creating the right concept.",
  },
  {
    number: "03",
    title: "DESIGN",
    icon: "PenTool",
    description: "Crafting visual design with a focus on user experience.",
  },
  {
    number: "04",
    title: "DEVELOP",
    icon: "Code2",
    description: "Building fast, responsive, and high-performing websites.",
  },
  {
    number: "05",
    title: "DELIVER",
    icon: "Send",
    description: "Testing, optimizing, and launching with perfection.",
  },
];

export const quote = {
  text: "Good design and strong architecture are the foundation of great technology.",
  signature: "Nsengiyumva Clinton",
  closingLine: "LET'S CREATE SOMETHING GREAT TOGETHER.",
};

export const reviews = [
  {
    id: "review-1",
    name: "Aline Uwase",
    role: "Product Manager, Kigali Tech",
    rating: 5,
    date: "Sep 2026",
    comment:
      "Clinton turned a messy system brief into a clear architecture plan. The RISC-V pipeline work was documented well and easy for our team to follow.",
    response: {
      author: "Nsengiyumva Clinton",
      date: "Sep 2026",
      text: "Thank you, Aline. Glad the architecture notes helped the team ship faster. Happy to refine the next pipeline stage with you.",
    },
  },
  {
    id: "review-2",
    name: "Jean Bosco",
    role: "Systems Engineer",
    rating: 5,
    date: "Aug 2026",
    comment:
      "Reliable on hardware-software integration. He explained cache and controller trade-offs in a way that made our infrastructure decisions obvious.",
    response: {
      author: "Nsengiyumva Clinton",
      date: "Aug 2026",
      text: "Appreciate the kind words, Jean. Those controller constraints were the interesting part — looking forward to the cluster follow-up.",
    },
  },
  {
    id: "review-3",
    name: "Sarah Nkusi",
    role: "Founder, NodeLab",
    rating: 4,
    date: "Jul 2026",
    comment:
      "Clean communication and solid delivery on our distributed node setup. Would have loved a bit more dashboard polish, but the core system is stable.",
    response: {
      author: "Nsengiyumva Clinton",
      date: "Jul 2026",
      text: "Thanks for the honest feedback, Sarah. The next iteration will include a tighter ops dashboard without touching the stable cluster core.",
    },
  },
];

export const contact = {
  email: "niclinton586@gmail.com",
  website: "github.com/niclinton586",
  phone: "+250 781 676 200",
  location: "Kigali, Rwanda",
  ctaLine: "AVAILABLE FOR FREELANCE",
  heading: "LET'S WORK TOGETHER",
  description:
    "I'm currently open for new projects and collaborations. Let's create something amazing that drives results.",
  mockupImage:
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&q=80",
};

export const footer = {
  headlineStart: "Let's create",
  headlineMiddle: "something great",
  headlineAccent: "together.",
  ctaButtonText: "Let's Connect",
  ctaLink: "#contact",
  watermarkTextTop: profile.firstName || "NSENGIYUMVA",
  watermarkTextBottom: profile.lastName || "CLINTON",
  tagline: `${profile.role || "Computer System & Architecture"} · Build · Innovate · Deliver`,
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#home" },
    { label: "Skills", href: "#projects" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#projects" },
    { label: "Services", href: "#projects" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    { name: "GitHub", icon: "Github", href: `https://${contact.website}` },
    { name: "LinkedIn", icon: "Linkedin", href: "https://linkedin.com" },
    { name: "Twitter", icon: "Twitter", href: "https://twitter.com" },
    { name: "Instagram", icon: "Instagram", href: "https://instagram.com" },
    { name: "YouTube", icon: "Youtube", href: "https://youtube.com" },
  ],
  copyright: `© ${new Date().getFullYear()} ${profile.firstName} ${profile.lastName}. All rights reserved.`,
};
