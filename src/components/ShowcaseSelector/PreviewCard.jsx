import React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiSend } from "react-icons/fi";

const EASE = [0.22, 1, 0.36, 1];
const DEFAULT_GLOW = ["#2563EB", "#F97316"];

const cardVariants = {
  full: {
    initial: { opacity: 0, rotateX: -4, rotateY: 8, scale: 0.96 },
    animate: {
      opacity: 1,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.18, ease: EASE },
    },
    exit: {
      opacity: 0,
      rotateX: 6,
      rotateY: -8,
      scale: 0.96,
      transition: { duration: 0.18, ease: EASE },
    },
  },
  reduced: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
};

const GlowBlob = ({ color, className, drift, reduceMotion }) => {
  const colorTransition = { duration: 0.8, ease: "easeInOut" };

  if (reduceMotion) {
    return (
      <motion.div
        className={className}
        initial={false}
        animate={{ backgroundColor: color }}
        transition={{ backgroundColor: colorTransition }}
      />
    );
  }

  const driftTransition = {
    duration: 8,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  };

  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ backgroundColor: color, ...drift }}
      transition={{
        backgroundColor: colorTransition,
        x: driftTransition,
        y: driftTransition,
        scale: driftTransition,
      }}
    />
  );
};

const TypingDots = ({ reduceMotion }) => (
  <span className="inline-flex items-center gap-1" aria-hidden="true">
    {[0, 1, 2].map((i) =>
      reduceMotion ? (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-neutral-500"
        />
      ) : (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-neutral-500"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      )
    )}
  </span>
);

const ChatPreview = ({ onOpen, reduceMotion }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label="Ask me anything — open the contact form"
    className="group flex h-full w-full flex-col justify-between bg-slate-50 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary dark:bg-[#0F0F0F] sm:p-5 dark:focus-visible:ring-primary-light"
  >
    <div className="flex flex-col gap-2 sm:gap-3">
      <div className="flex items-end gap-2">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-[10px] font-semibold text-white sm:h-8 sm:w-8 sm:text-xs"
          aria-hidden="true"
        >
          H
        </span>
        <p className="max-w-[85%] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 shadow-sm dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-neutral-200 sm:text-sm">
          Hi! I&apos;m Hasnain 👋 — full-stack developer. What are you building?
        </p>
      </div>
      <div className="flex items-end gap-2 pl-8 sm:pl-10">
        <p className="max-w-[80%] rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600 dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-neutral-400 sm:text-xs">
          Ask about projects, availability or a quote.
        </p>
      </div>
      <div className="pl-8 sm:pl-10">
        <span className="inline-flex rounded-2xl border border-slate-200 bg-white px-3 py-2 dark:border-[#262626] dark:bg-[#1A1A1A]">
          <TypingDots reduceMotion={reduceMotion} />
        </span>
      </div>
    </div>

    <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 transition-colors group-hover:border-primary/50 dark:border-[#262626] dark:bg-[#141414] dark:group-hover:border-primary-light/50 sm:py-2.5">
      <span className="flex-1 truncate text-xs text-slate-400 dark:text-neutral-500 sm:text-sm">
        Ask me anything…
      </span>
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-white transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <FiSend className="h-3.5 w-3.5" />
      </span>
    </div>
  </button>
);

const ImagePreview = ({ option, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`${option.cta}: ${option.title}`}
    className="group block h-full w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary dark:focus-visible:ring-primary-light"
  >
    <img
      src={option.preview.src}
      alt={option.preview.alt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
    />
  </button>
);

const PreviewCard = ({ option, onOpen, panelId, labelledBy }) => {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? cardVariants.reduced : cardVariants.full;
  const [glowA, glowB] = option.glow ?? DEFAULT_GLOW;
  const tags = (option.tags ?? []).slice(0, 2);

  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={labelledBy}
      className="relative"
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute -inset-6 z-0 sm:-inset-10"
        aria-hidden="true"
      >
        <GlowBlob
          color={glowA}
          reduceMotion={reduceMotion}
          drift={{ x: [0, 24, -12], y: [0, -16, 12], scale: [1, 1.08, 0.96] }}
          className="absolute left-0 top-0 h-2/3 w-2/3 rounded-full opacity-[0.35] blur-3xl dark:opacity-[0.45]"
        />
        <GlowBlob
          color={glowB}
          reduceMotion={reduceMotion}
          drift={{ x: [0, -20, 14], y: [0, 18, -10], scale: [1, 0.94, 1.06] }}
          className="absolute bottom-0 right-0 h-2/3 w-2/3 rounded-full opacity-[0.35] blur-3xl dark:opacity-[0.45]"
        />
      </div>

      <div className="relative z-10" style={{ perspective: 1200 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={option.id}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-[#262626] dark:bg-[#141414] dark:shadow-black/40">
              <div className="flex items-center gap-3 border-b border-slate-200 px-3 py-2 dark:border-[#262626] sm:px-4">
                <div className="flex shrink-0 gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-neutral-700" />
                </div>
                <span className="min-w-0 truncate font-mono text-xs text-slate-500 dark:text-neutral-500">
                  {option.title}
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full">
                {option.preview?.type === "chat" ? (
                  <ChatPreview onOpen={onOpen} reduceMotion={reduceMotion} />
                ) : (
                  <ImagePreview option={option} onOpen={onOpen} />
                )}
              </div>
            </div>

            {/* Caption + tags + CTA */}
            <div className="mt-4 sm:mt-5">
              <p className="text-sm text-slate-600 dark:text-neutral-400 sm:text-base">
                {option.caption}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                {tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-slate-200 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-neutral-800 dark:text-neutral-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  type="button"
                  onClick={onOpen}
                  className="ml-auto inline-flex items-center gap-1 rounded-md text-sm font-medium text-primary-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:text-primary-light dark:focus-visible:ring-primary-light dark:focus-visible:ring-offset-[#0A0A0A]"
                >
                  {option.cta}
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PreviewCard;
