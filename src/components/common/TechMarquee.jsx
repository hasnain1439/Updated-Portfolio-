import React from "react";
import BrandIcon from "./BrandIcon";

const STACK = [
  { name: "React", brand: "react" },
  { name: "Next.js", brand: "nextjs" },
  { name: "React Native", brand: "react" },
  { name: "TypeScript", brand: "typescript" },
  { name: "JavaScript", brand: "javascript" },
  { name: "Node.js", brand: "nodejs" },
  { name: "Express", brand: "express" },
  { name: "GraphQL", brand: "graphql" },
  { name: "PostgreSQL", brand: "postgresql" },
  { name: "MongoDB", brand: "mongodb" },
  { name: "Prisma", brand: "prisma" },
  { name: "Redux Toolkit", brand: "redux" },
  { name: "Tailwind CSS", brand: "tailwind" },
  { name: "Electron", brand: "electron" },
  { name: "Git", brand: "git" },
  { name: "Vercel", brand: "vercel" },
];

// Slow, infinite strip of the stack (list rendered twice for a seamless loop).
export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="border-y border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <p className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-slate-500 dark:text-neutral-400">
          Stack I ship with
        </p>
        <div className="marquee-mask relative overflow-hidden flex-1">
          <ul className="marquee-track flex w-max gap-10">
            {[...STACK, ...STACK].map((t, i) => (
              <li
                key={`${t.name}-${i}`}
                aria-hidden={i >= STACK.length}
                className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <BrandIcon brand={t.brand} className="text-lg" />
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
