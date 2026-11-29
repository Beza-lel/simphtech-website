"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

interface TextRevealByLineProps {
  text: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export function TextRevealByLine({
  text,
  className = "",
  lineClassName = "",
  delay = 0,
}: TextRevealByLineProps) {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    if (currentLine.length + word.length > 50) {
      lines.push(currentLine.trim());
      currentLine = word + " ";
    } else {
      currentLine += word + " ";
    }
  }
  if (currentLine.trim()) lines.push(currentLine.trim());

  return (
    <div className={className}>
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: delay + i * 0.12, ease }}
          className={lineClassName}
        >
          {line}
        </motion.div>
      ))}
    </div>
  );
}
