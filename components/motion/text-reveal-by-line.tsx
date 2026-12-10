"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

interface TextRevealByLineProps {
  className?: string;
  delay?: number;
  lineClassName?: string;
  text: string;
}

export function TextRevealByLine({
  text,
  className = "",
  lineClassName = "",
  delay = 0,
}: TextRevealByLineProps) {
  const words = text.split(" ");
  // Each line carries the character offset it starts at, which is unique and
  // stable for a given text, so it doubles as the React key.
  const lines: { start: number; text: string }[] = [];
  let currentLine = "";
  let lineStart = 0;
  let cursor = 0;

  for (const word of words) {
    if (currentLine.length + word.length > 50) {
      lines.push({ start: lineStart, text: currentLine.trim() });
      lineStart = cursor;
      currentLine = `${word} `;
    } else {
      currentLine += `${word} `;
    }
    cursor += word.length + 1;
  }
  if (currentLine.trim()) {
    lines.push({ start: lineStart, text: currentLine.trim() });
  }

  return (
    <div className={className}>
      {lines.map((line, i) => (
        <motion.div
          className={lineClassName}
          initial={{ opacity: 0, y: 40 }}
          key={line.start}
          transition={{ delay: delay + i * 0.12, duration: 0.8, ease }}
          viewport={{ margin: "-100px", once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {line.text}
        </motion.div>
      ))}
    </div>
  );
}
