// "What brings you here?" content, grouped by tab.
// To add a project: copy an item into a tab's `options`. For a new image, import it from
// src/assets (or put it in /public and use its path) and set preview.src.
import applyReach from "../assets/projectsImg/applyReach.webp";
import constructionSaas from "../assets/projectsImg/constructionSaas.webp";
import programmingBridge from "../assets/projectsImg/programmingBridge.webp";
import erpPos from "../assets/projectsImg/erpPos.webp";
import crypto from "../assets/projectsImg/crypto.webp";
import shoesWeb from "../assets/projectsImg/shoesWeb.webp";
import teckwrap from "../assets/projectsImg/teckwrap.webp";
import orez from "../assets/projectsImg/orez.webp";
import sigmagraft from "../assets/projectsImg/sigmagraft.webp";
import officegear from "../assets/projectsImg/officegear.webp";

const image = (src, alt) => ({ type: "image", src, alt });
const live = (href, cta = "Open live site") => ({ href, cta, external: true });
const toProjects = { href: "#projects", cta: "See my projects", external: false };

// Last option in every tab.
const chat = {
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
};

export const showcaseTabs = [
  {
    id: "fullstack",
    label: "Full Stack",
    options: [
      {
        id: "applyreach",
        label: "ApplyReach",
        title: "ApplyReach",
        caption: "Email outreach scheduler – Next.js, Express, PostgreSQL",
        tags: ["Next.js", "PostgreSQL"],
        glow: ["#2563EB", "#F97316"],
        ...live("https://applyreach.vercel.app/", "Open live app"),
        preview: image(applyReach, "ApplyReach dashboard with scheduled, sent-today and replied counters and a getting-started checklist"),
      },
      {
        id: "construction",
        label: "Construction SaaS",
        title: "Construction management SaaS",
        caption: "Multi-tenant SaaS for contractors – web, desktop and offline mobile",
        tags: ["Node.js", "Multi-tenant"],
        glow: ["#0EA5E9", "#F59E0B"],
        ...toProjects,
        preview: image(constructionSaas, "Construction SaaS dashboard with active projects, pending approvals, receivables and supplier credit"),
      },
      {
        id: "erp",
        label: "Multi-brand ERP & POS",
        title: "Multi-brand ERP",
        caption: "ERP dashboard and mobile app for restaurant chains – React, React Native",
        tags: ["React", "Redux Saga"],
        glow: ["#9333EA", "#F59E0B"],
        ...toProjects,
        preview: image(erpPos, "POS dashboard with order counters, sales by branch and time analysis"),
      },
      {
        id: "programming-bridge",
        label: "Programming Bridge",
        title: "Programming Bridge",
        caption: "Software agency website with lead generation – Next.js, Node.js",
        tags: ["Next.js", "TypeScript"],
        glow: ["#16A34A", "#F59E0B"],
        ...live("https://www.programmingbridge.org/"),
        preview: image(programmingBridge, "Programming Bridge homepage: We design and build software people enjoy using"),
      },
      {
        id: "ai-lms",
        label: "AI LMS & face recognition",
        title: "AI LMS · Face-recognition attendance",
        caption: "Face-recognition attendance with ArcFace (Python)",
        tags: ["Python", "ArcFace"],
        glow: ["#4F46E5", "#FB923C"],
        ...toProjects,
        preview: image("/showcase/ai-attendance.svg", "Final-year project: AI learning management system marking attendance with face recognition"),
      },
      chat,
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    options: [
      {
        id: "crypto",
        label: "Crypto Hunter",
        title: "Crypto Hunter",
        caption: "Live crypto prices, trends and market data from CoinGecko",
        tags: ["React", "CoinGecko API"],
        glow: ["#2563EB", "#10B981"],
        ...live("https://cryptohunter.cc.cd/", "Open live app"),
        preview: image(crypto, "Crypto Hunter market table with prices, 24h changes and 7-day charts"),
      },
      {
        id: "shoes",
        label: "Shoes store",
        title: "Shoes store",
        caption: "Footwear storefront with filtering, cart and motion",
        tags: ["React", "Tailwind CSS"],
        glow: ["#0EA5E9", "#F97316"],
        ...live("https://shoes-web-five.vercel.app/"),
        preview: image(shoesWeb, "Shoes store homepage hero"),
      },
      chat,
    ],
  },
  {
    id: "bigcommerce",
    label: "BigCommerce",
    options: [
      {
        id: "teckwrap",
        label: "TeckWrap UAE",
        title: "teckwrapuae.ae",
        caption: "Vinyl wrap and paint-protection-film store",
        tags: ["BigCommerce", "Automotive"],
        glow: ["#2563EB", "#FACC15"],
        ...live("https://teckwrapuae.ae/", "Open live store"),
        preview: image(teckwrap, "TeckWrap UAE homepage with a black sports car and the Dubai skyline"),
      },
      {
        id: "orez",
        label: "OREZ UAE",
        title: "orez.ae",
        caption: "Architectural film supplier for homes and businesses",
        tags: ["BigCommerce", "Interiors"],
        glow: ["#78716C", "#D6A86A"],
        ...live("https://orez.ae/", "Open live store"),
        preview: image(orez, "OREZ UAE homepage: Premium architectural films"),
      },
      {
        id: "sigmagraft",
        label: "SigmaGraft",
        title: "shop.sigmagraft.com",
        caption: "Dental biomaterials shop for clinics",
        tags: ["BigCommerce", "Medical"],
        glow: ["#1D4ED8", "#0E7490"],
        ...live("https://shop.sigmagraft.com/", "Open live store"),
        preview: image(sigmagraft, "SigmaGraft homepage: Complete regenerative solution"),
      },
      {
        id: "officegear",
        label: "OfficeGear",
        title: "officegear.co.za",
        caption: "Office supplies store with a bulk quote flow",
        tags: ["BigCommerce", "Office supplies"],
        glow: ["#16A34A", "#F59E0B"],
        ...live("https://officegear.co.za/", "Open live store"),
        preview: image(officegear, "OfficeGear homepage with category menu and bulk order banner"),
      },
      chat,
    ],
  },
];
