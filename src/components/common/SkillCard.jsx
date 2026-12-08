import React from "react";
import BrandIcon from "./BrandIcon";
import { brandColors } from "../../data/brandColors";

// One cell of the skills grid. Hover: brand-coloured light follows the cursor, the logo
// lifts and a line draws along the top.
// Optional `tools`: names shown as small chips under the description.
export default function SkillCard({ skill, description, category, brand, tools }) {
  // Written straight to the element so moving the mouse never re-renders the card.
  const trackPointer = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <div
      onPointerMove={trackPointer}
      style={{ "--brand": brandColors[brand] ?? "#737373" }}
      className="group relative h-full overflow-hidden p-6 border-r border-b border-slate-200 dark:border-neutral-800 bg-white dark:bg-dark"
    >
      <span aria-hidden="true" className="skill-spotlight" />
      <span aria-hidden="true" className="skill-line" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className={`skill-logo inline-flex ${brand === "react" ? "skill-logo-spin" : ""}`}>
            <BrandIcon brand={brand} className="text-2xl" />
          </span>
          {category && (
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-slate-400 dark:text-neutral-500">
              {category}
            </span>
          )}
        </div>
        <h3 className="mt-6 text-base font-semibold tracking-tight text-slate-900 dark:text-white transition-transform duration-300 group-hover:translate-x-1">
          {skill}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{description}</p>
        {tools?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tools.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-neutral-700 font-mono text-xs text-slate-700 dark:text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
