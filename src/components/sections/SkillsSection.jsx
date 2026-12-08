import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import SkillCard from "../common/SkillCard";
import BrandIcon from "../common/BrandIcon";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Technologies" },
    { id: "frontend", label: "Frontend & Mobile" },
    { id: "backend", label: "Backend & Database" },
    { id: "tools", label: "Tools & Workflow" },
    { id: "ai", label: "AI Tools" },
  ];

  const allSkills = [
    {
      id: 1,
      category: "frontend",
      skill: "React.js",
      description: "Developing modular, component-driven user interfaces with modern hooks, context, and state architectures.",
      brand: "react",
    },
    {
      id: 2,
      category: "frontend",
      skill: "Next.js",
      description: "Building production-grade SSR & SSG full-stack web applications with App Router, server actions, and SEO optimization.",
      brand: "nextjs",
    },
    {
      id: 3,
      category: "frontend",
      skill: "React Native",
      description: "Crafting cross-platform native mobile applications for iOS & Android with custom native components and navigation.",
      brand: "react",
    },
    {
      id: 4,
      category: "backend",
      skill: "Node.js",
      description: "Building scalable backend services, asynchronous event-driven architectures, and high-throughput RESTful APIs.",
      brand: "nodejs",
    },
    {
      id: 5,
      category: "backend",
      skill: "Express.js",
      description: "Architecting modular API endpoints, middleware pipelines, JWT auth, request validation, and error handlers.",
      brand: "express",
    },
    {
      id: 6,
      category: "backend",
      skill: "PostgreSQL",
      description: "Designing relational database schemas, structured data models, complex queries, indexing, and connection pools.",
      brand: "postgresql",
    },
    {
      id: 7,
      category: "backend",
      skill: "MongoDB",
      description: "Designing flexible NoSQL database schemas, CRUD operations, indexing, and Mongoose ODM modeling.",
      brand: "mongodb",
    },
    {
      id: 8,
      category: "frontend",
      skill: "Tailwind CSS",
      description: "Crafting modern, bespoke responsive layouts with utility-first CSS, custom design tokens, and fluid animations.",
      brand: "tailwind",
    },
    {
      id: 9,
      category: "frontend",
      skill: "Bootstrap",
      description: "Developing rapid responsive grid systems, accessible UI components, and clean mobile-first web layouts.",
      brand: "bootstrap",
    },
    {
      id: 10,
      category: "frontend",
      skill: "Redux Toolkit & Saga",
      description: "Managing predictable global state with Redux Toolkit slices and complex asynchronous side-effects with Redux Saga across web and mobile.",
      brand: "redux",
    },
    {
      id: 11,
      category: "frontend",
      skill: "JavaScript (ES6+)",
      description: "Deep mastery of asynchronous JS, async/await, closures, modules, and modern language features.",
      brand: "javascript",
    },
    {
      id: 22,
      category: "frontend",
      skill: "TypeScript",
      description: "Typed components, API contracts and shared models that catch mistakes before they reach production.",
      brand: "typescript",
    },
    {
      id: 12,
      category: "backend",
      skill: "REST APIs & JWT Auth",
      description: "Creating secure RESTful API architectures with JSON Web Tokens, role-based access control, and payload security.",
      brand: "api",
    },
    {
      id: 20,
      category: "backend",
      skill: "GraphQL",
      description: "Working with typed schemas, queries and mutations to fetch exactly the data each screen needs.",
      brand: "graphql",
    },
    {
      id: 23,
      category: "backend",
      skill: "Prisma ORM",
      description: "Type-safe PostgreSQL access with schema modelling, migrations, relations and transactions.",
      brand: "prisma",
    },
    {
      id: 24,
      category: "frontend",
      skill: "BigCommerce",
      description: "Building and customising live storefronts: themes, product and category pages, widgets and responsive layouts.",
      brand: "bigcommerce",
    },
    {
      id: 13,
      category: "tools",
      skill: "Git, GitHub & GitLab",
      description: "Feature branch workflows, pull requests and merge requests, merge conflict resolution, and repository management.",
      brand: "git",
    },
    {
      id: 14,
      category: "tools",
      skill: "Postman & API Testing",
      description: "Comprehensive endpoint testing, automated request collections, environment variables, and authentication simulations.",
      brand: "postman",
    },
    {
      id: 21,
      category: "tools",
      skill: "Vercel & CI/CD",
      description: "Git-based deployments on Vercel: preview builds for branches, automatic production releases on merge, environment variables and custom domains.",
      brand: "vercel",
    },
    {
      id: 15,
      category: "ai",
      skill: "GitHub Copilot",
      description: "In-editor code suggestions while writing components, API routes and boilerplate — accepted only after review.",
      brand: "copilot",
      tools: ["Code completion"],
    },
    {
      id: 16,
      category: "ai",
      skill: "Cursor",
      description: "AI-first code editor for writing and refactoring features across files, with every change reviewed before it ships.",
      brand: "cursor",
      tools: ["Writing code", "Refactoring"],
    },
    {
      id: 17,
      category: "ai",
      skill: "Claude Code",
      description: "Terminal-based coding agent for multi-file changes, refactors and code reviews on real projects.",
      brand: "claudecode",
      tools: ["Multi-file changes", "Code review"],
    },
    {
      id: 18,
      category: "ai",
      skill: "ChatGPT",
      description: "Debugging errors, reviewing code and drafting technical documentation faster.",
      brand: "openai",
      tools: ["Debugging", "Docs"],
    },
    {
      id: 19,
      category: "ai",
      skill: "Claude",
      description: "UI design exploration, SEO (meta tags, Open Graph, structured data), code review and documentation.",
      brand: "claude",
      tools: ["UI design", "SEO", "Code review"],
    },
  ];

  const categoryLabel = { frontend: "Frontend", backend: "Backend", tools: "Tooling", ai: "AI" };

  const filteredSkills =
    activeCategory === "all"
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  const additionalTags = [
    { name: "Next.js SSR & SSG", brand: "nextjs" },
    { name: "PostgreSQL & SQL", brand: "postgresql" },
    { name: "Mongoose & NoSQL", brand: "mongodb" },
    { name: "Axios", brand: "axios" },
    { name: "Formik & Yup", brand: "formik" },
    { name: "Zod Validation", brand: "zod" },
    { name: "JWT Authentication", brand: "jwt" },
    { name: "Swagger / OpenAPI", brand: "swagger" },
    { name: "Context API", brand: "react" },
    { name: "Reactstrap & Bootstrap 5", brand: "bootstrap" },
    { name: "Electron (Desktop Apps)", brand: "electron" },
    { name: "Nodemailer & IMAP", brand: "mail" },
    { name: "GitHub Collaboration", brand: "github" },
  ];

  return (
    <section className="py-20 md:py-28 bg-light-bg dark:bg-dark relative overflow-hidden transition-colors" id="skills">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="Skills" title="Technical Skills & Proficiencies" description="The tools I reach for to take a product from schema to screen." />
        </motion.div>

        {/* Category Tabs Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer border ${
                activeCategory === cat.id
                  ? "text-white border-transparent dark:text-neutral-900"
                  : "bg-transparent text-slate-600 dark:text-neutral-400 border-slate-200 dark:border-neutral-800 hover:border-slate-400 dark:hover:border-neutral-600 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {activeCategory === cat.id && (
                <motion.span
                  layoutId="skills-active-tab"
                  className="absolute -inset-px rounded-lg bg-slate-900 dark:bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-slate-200 dark:border-neutral-800"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((item, index) => (
              <motion.div
                key={item.id}
                layout="position"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: (index % 4) * 0.08,
                  layout: { type: "spring", stiffness: 260, damping: 30 },
                }}
              >
                <SkillCard
                  skill={item.skill}
                  description={item.description}
                  brand={item.brand}
                  category={categoryLabel[item.category]}
                  tools={item.tools}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional Tools Section */}
        <div className="mt-14">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-neutral-400 mb-5">
            Complementary Tools & Libraries
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {additionalTags.map((tag, idx) => (
              <motion.span
                key={tag.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", delay: idx * 0.03 } }}
                viewport={{ once: true }}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 text-[13px] hover:border-slate-400 dark:hover:border-neutral-600 transition-colors"
              >
                <BrandIcon brand={tag.brand} className="text-base" />
                {tag.name}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
