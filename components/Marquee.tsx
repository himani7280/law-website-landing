"use client";
import { motion } from "framer-motion";
import { marquee } from "@/data/data";

export default function Marquee() {
  const list = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden bg-[#d9b36c] py-4 sm:py-5 border-y border-[#8f6a2a]/30 shadow-inner">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-8 sm:gap-12"
      >
        {list.map((m, i) => (
          <span
            key={i}
            className="flex items-center gap-8 sm:gap-12 whitespace-nowrap font-[family-name:var(--font-title)] text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-[#12060c]"
          >
            <span>{m}</span>
            <span className="text-[#12060c]/60 text-xl sm:text-2xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
