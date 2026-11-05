"use client";
import { motion } from "framer-motion";
import { stagger, fadeUp, wordReveal } from "@/data/data";
import WordsIn from "./WordsIn";

type Props = { eyebrow: string; title: string; light?: boolean; center?: boolean; text?: string; className?: string };

export default function SectionHead({ eyebrow, title, light, center, text, className = "" }: Props) {
  const hasMb = /\bmb-/.test(className);
  const mbClass = hasMb ? "" : "mb-6 sm:mb-8";
  const alignClass = center && !className.includes("text-") ? "mx-auto text-center" : "";
  const maxWClass = !className.includes("max-w-") && !className.includes("w-full") ? "max-w-3xl" : "";
  const fullClass = [mbClass, alignClass, maxWClass, className].filter(Boolean).join(" ");

  return (
    <motion.div
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={fullClass}
    >
      <motion.span variants={fadeUp} className={`inline-flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#b98a3e] whitespace-nowrap max-w-full before:content-[''] before:h-px before:w-6 sm:before:w-10 before:bg-[#b98a3e] before:shrink-0 ${center ? "justify-center after:content-[''] after:h-px after:w-6 sm:after:w-10 after:bg-[#b98a3e] after:shrink-0" : ""}`}>{eyebrow}</motion.span>
      <h2 className={`font-[family-name:var(--font-title)] text-[1.85rem] font-semibold sm:text-[2.5rem] lg:text-[2.85rem] xl:text-[3.25rem] tracking-tight mt-3.5 leading-[1.14] ${light ? "text-white" : "text-[#1e0a14]"}`}>
        {title.split("\n").map((line, lineIdx) => (
          <span key={lineIdx} className="block leading-[1.14]">
            {line.split(" ").map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden align-baseline pb-[0.22em] -mb-[0.22em]">
                <motion.span variants={wordReveal} className="inline-block leading-[1.14] pb-[0.05em]">{w}</motion.span>
              </span>
            ))}
          </span>
        ))}
      </h2>
      {text && (
        <WordsIn text={text} delay={0.5} step={0.03} className={`mt-5 text-base leading-relaxed ${light ? "text-white/70" : "text-[#2a0f1c]/70"}`} />
      )}
    </motion.div>
  );
}
