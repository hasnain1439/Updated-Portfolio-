import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import OptionList from "./OptionList";
import PreviewCard from "./PreviewCard";
import { showcaseTabs } from "../../data/showcaseOptions";

// Idle time before the options start rotating on their own, and between steps.
const ROTATE_MS = 5000;

// "What brings you here?" chooser: pick a category, then a project on the left;
// its preview shows on the right. Rotation stays inside the chosen category.
export default function ShowcaseSelector({ tabs = showcaseTabs }) {
  const idPrefix = useId();
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { amount: 0.4 });

  const [tabIndex, setTabIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const { options } = tabs[tabIndex];
  // Tallest list, so switching category doesn't move the desktop layout.
  const maxOptions = Math.max(...tabs.map((t) => t.options.length));
  // Bumped on every change so the rotation timer (and its progress dash) restarts.
  const [cycle, setCycle] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  const paused = hovering || focusWithin || !inView;

  useEffect(() => {
    if (paused || options.length < 2) return undefined;
    const timer = setTimeout(() => {
      setActiveIndex((i) => (i + 1) % options.length);
      setCycle((c) => c + 1);
    }, ROTATE_MS);
    return () => clearTimeout(timer);
  }, [paused, cycle, options.length]);

  const select = useCallback((index) => {
    setActiveIndex(index);
    setCycle((c) => c + 1);
  }, []);

  const selectTab = (index) => {
    setTabIndex(index);
    select(0);
  };

  const open = useCallback(
    (index) => {
      const option = options[index];
      if (!option) return;
      if (option.external) {
        // window.open returns null whenever "noopener" is passed, so open plainly
        // and cut the opener link by hand; fall back to this tab only if blocked.
        const win = window.open(option.href, "_blank");
        if (win) win.opener = null;
        else window.location.href = option.href;
        return;
      }
      const target = document.querySelector(option.href);
      if (!target) return;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      // Land the visitor in the form when they asked to chat.
      if (option.href === "#contact") {
        document.getElementById("contact-name")?.focus({ preventScroll: true });
      }
    },
    [options, reduceMotion]
  );

  const active = options[activeIndex];
  const activeTabId = `${idPrefix}-tab-${active.id}`;

  return (
    <section
      id="what-i-build"
      className="relative overflow-hidden py-20 md:py-28 bg-light-bg dark:bg-dark transition-colors"
    >
      <div
        ref={rootRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 lg:gap-16 items-center"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        // Only keyboard focus pauses rotation; a tap or click leaves focus behind
        // on the button and would otherwise stop it for good.
        onFocus={(e) => setFocusWithin(e.target.matches(":focus-visible"))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false);
        }}
      >
        {/* Left: heading, progress dashes, options */}
        <div className="min-w-0">
          <SectionTitle
            subtitle="What I build"
            title="What brings you here?"
            description="Pick what you're looking for and I'll show you the work that fits."
          />

          <div className="-mt-6 mb-6 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1 w-8 rounded-full bg-primary dark:bg-primary-light" />
            <span className="relative h-1 w-8 overflow-hidden rounded-full bg-slate-200 dark:bg-neutral-800">
              <motion.span
                key={`${cycle}-${paused}`}
                className="absolute inset-y-0 left-0 rounded-full bg-primary/70 dark:bg-primary-light/70"
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{ duration: paused ? 0 : ROTATE_MS / 1000, ease: "linear" }}
              />
            </span>
          </div>

          <div role="group" aria-label="Project category" className="mb-5 flex flex-wrap gap-2">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={index === tabIndex}
                onClick={() => selectTab(index)}
                className={`px-3.5 py-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                  index === tabIndex
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                    : "bg-transparent text-slate-600 dark:text-neutral-400 border-slate-200 dark:border-neutral-800 hover:border-slate-400 dark:hover:border-neutral-600 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="md:min-h-[var(--list-h)]" style={{ "--list-h": `${maxOptions * 3.75}rem` }}>
            <OptionList
              options={options}
              activeIndex={activeIndex}
              onSelect={select}
              onOpen={open}
              idPrefix={idPrefix}
            />
          </div>
        </div>

        {/* Right: preview card with glow, caption and tags */}
        <div className="min-w-0">
          <PreviewCard
            option={active}
            onOpen={() => open(activeIndex)}
            panelId={`${idPrefix}-panel`}
            labelledBy={activeTabId}
          />
        </div>
      </div>
    </section>
  );
}
