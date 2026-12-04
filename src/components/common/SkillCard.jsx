import React from "react";

// One cell of the skills grid: hairline borders instead of shadows.
// Optional `tools`: names shown as small chips under the description.
export default function SkillCard({ skill, description, category, icon: Icon, tools }) {
  return (
    <div className="group h-full p-6 border-r border-b border-slate-200 dark:border-neutral-800 bg-white dark:bg-dark hover:bg-slate-50 dark:hover:bg-neutral-900/60 transition-colors">
      <div className="flex items-center justify-between">
        {Icon && (
          <Icon className="text-xl text-slate-700 dark:text-neutral-300 group-hover:text-primary dark:group-hover:text-white transition-colors" />
        )}
        {category && (
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-slate-400 dark:text-neutral-500">
            {category}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-base font-semibold tracking-tight text-slate-900 dark:text-white">{skill}</h3>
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
  );
}
