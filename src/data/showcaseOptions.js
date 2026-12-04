// To swap a preview image: import a new file from src/assets (or put one in /public and use its path) and set preview.src.
import applyReach from "../assets/projectsImg/applyReach.webp";
import constructionSaas from "../assets/projectsImg/constructionSaas.webp";

export const showcaseOptions = [
  {
    id: "fullstack",
    label: "Full-stack web apps",
    title: "ApplyReach",
    caption: "Email outreach scheduler – Next.js, Express, PostgreSQL",
    tags: ["Next.js", "PostgreSQL"],
    glow: ["#2563EB", "#F97316"],
    cta: "Open live app",
    href: "https://applyreach.vercel.app/",
    external: true,
    preview: {
      type: "image",
      src: applyReach,
      alt: "ApplyReach dashboard with scheduled, sent-today and replied counters and a getting-started checklist",
    },
  },
  {
    id: "ai",
    label: "AI & computer vision",
    title: "AI LMS · Face-recognition attendance",
    caption: "Face-recognition attendance with ArcFace (Python)",
    tags: ["Python", "ArcFace"],
    glow: ["#4F46E5", "#FB923C"],
    cta: "See my projects",
    href: "#projects",
    external: false,
    preview: {
      type: "image",
      src: "/showcase/ai-attendance.svg",
      alt: "Final-year project: AI learning management system marking attendance with face recognition",
    },
  },
  {
    id: "saas",
    label: "SaaS & multi-tenant backends",
    title: "Construction management SaaS",
    caption: "Multi-tenant SaaS for contractors",
    tags: ["Node.js", "Multi-tenant"],
    glow: ["#0EA5E9", "#F59E0B"],
    cta: "See my projects",
    href: "#projects",
    external: false,
    preview: {
      type: "image",
      src: constructionSaas,
      alt: "Construction SaaS dashboard with active projects, pending approvals, receivables and supplier credit",
    },
  },
  {
    id: "chat",
    label: "Chat with me",
    title: "hasnain — chat",
    caption: "Ask me anything — projects, availability or a quote.",
    tags: ["Open to work"],
    glow: ["#3B82F6", "#FDBA74"],
    cta: "Start a conversation",
    href: "#contact",
    external: false,
    preview: { type: "chat" },
  },
];
