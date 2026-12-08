import React from "react";
import { FiMail, FiServer } from "react-icons/fi";
import {
  SiAxios,
  SiBigcommerce,
  SiBootstrap,
  SiClaude,
  SiElectron,
  SiExpress,
  SiFormik,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGraphql,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedux,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import { brandColors } from "../../data/brandColors";

// Official marks missing from react-icons (paths from simple-icons, CC0).
const CursorLogo = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
    <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
  </svg>
);

const ClaudeCodeLogo = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
    <path d="M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z" />
  </svg>
);

// Official logos; colours live in data/brandColors.js. `api` and `mail` are generic icons (no brand logo exists).
const LOGOS = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  nodejs: SiNodedotjs,
  express: SiExpress,
  graphql: SiGraphql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  prisma: SiPrisma,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  electron: SiElectron,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vercel: SiVercel,
  axios: SiAxios,
  formik: SiFormik,
  zod: SiZod,
  jwt: SiJsonwebtokens,
  swagger: SiSwagger,
  bigcommerce: SiBigcommerce,
  copilot: SiGithubcopilot,
  openai: SiOpenai,
  claude: SiClaude,
  cursor: CursorLogo,
  claudecode: ClaudeCodeLogo,
  api: FiServer,
  mail: FiMail,
};

export default function BrandIcon({ brand, className = "" }) {
  const Icon = LOGOS[brand];
  const color = brandColors[brand];
  return (
    <Icon
      aria-hidden="true"
      className={`shrink-0 ${color ? "" : "text-slate-900 dark:text-white"} ${className}`}
      style={color ? { color } : undefined}
    />
  );
}
