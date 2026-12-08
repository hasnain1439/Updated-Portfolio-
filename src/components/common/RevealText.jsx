import React from "react";
import { motion } from "framer-motion";

const part = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// Text rises into place word by word (or letter by letter) when scrolled into view.
// The padding/margin pair keeps descenders and tightly tracked edges from being clipped.
export default function RevealText({ text, by = "word", stagger = 0.06 }) {
  const parts = by === "letter" ? [...text] : text.split(" ");

  return (
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: stagger }}
    >
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {p === " " ? (
            " "
          ) : (
            <span className="inline-block overflow-hidden align-bottom pb-[0.2em] -mb-[0.2em] px-[0.08em] -mx-[0.08em]">
              <motion.span variants={part} className="inline-block">
                {p}
              </motion.span>
            </span>
          )}
          {by === "word" && i < parts.length - 1 && " "}
        </React.Fragment>
      ))}
    </motion.span>
  );
}
