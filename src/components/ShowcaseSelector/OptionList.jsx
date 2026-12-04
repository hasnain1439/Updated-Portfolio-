import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";

const highlightTransition = { type: "spring", stiffness: 400, damping: 35 };

const OptionList = ({ options, activeIndex, onSelect, onOpen, idPrefix }) => {
  const tabRefs = useRef([]);
  const count = options.length;

  const focusAndSelect = (index) => {
    tabRefs.current[index]?.focus();
    onSelect(index);
  };

  const handleKeyDown = (e, index) => {
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        e.preventDefault();
        focusAndSelect((index + 1) % count);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        e.preventDefault();
        focusAndSelect((index - 1 + count) % count);
        break;
      case "Home":
        e.preventDefault();
        focusAndSelect(0);
        break;
      case "End":
        e.preventDefault();
        focusAndSelect(count - 1);
        break;
      case "Enter":
        // Block the synthetic click so Enter only opens, never double-selects.
        e.preventDefault();
        onOpen(index);
        break;
      case " ":
        // Stop page scroll and the keyup click; Space just selects.
        e.preventDefault();
        onSelect(index);
        break;
      default:
        break;
    }
  };

  return (
    <div
      role="tablist"
      aria-orientation="vertical"
      aria-label="What brings you here?"
      className="flex w-full min-w-0 flex-col gap-1"
    >
      {options.map((option, index) => {
        const active = index === activeIndex;

        return (
          <button
            key={option.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${option.id}`}
            aria-selected={active}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={0}
            onFocus={() => onSelect(index)}
            onClick={() => onSelect(index)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") onSelect(index);
            }}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`relative w-full min-w-0 rounded-xl px-4 py-3.5 text-left text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:text-lg ${
              active
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 hover:bg-slate-100/70 hover:text-slate-800 dark:text-neutral-500 dark:hover:bg-white/[0.04] dark:hover:text-neutral-200"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-highlight`}
                transition={highlightTransition}
                className="absolute inset-0 rounded-xl bg-slate-100 dark:bg-white/[0.06]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex min-w-0 items-center gap-3">
              <FiPlus
                aria-hidden="true"
                className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                  active ? "rotate-90 text-primary dark:text-primary-light" : ""
                }`}
              />
              <span className="min-w-0 break-words">{option.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default OptionList;
