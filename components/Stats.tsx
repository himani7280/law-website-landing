"use client";
import { motion } from "framer-motion";
import { stats, fadeUp, cardPop, stagger } from "@/data/data";
import Counter from "./ui/Counter";

export default function Stats() {
  return (
    <section className="relative bg-[#f8f1e7]">
      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mx-auto w-full max-w-7xl px-3 sm:px-6 grid grid-cols-2 gap-3 sm:gap-6 pt-2 sm:pt-3 pb-10 sm:pb-14 lg:pb-16 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={cardPop} className="border-l-2 border-[#b98a3e] pl-3 sm:pl-5">
            <p className="font-[family-name:var(--font-title)] text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1e0a14]">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 min-h-[2.5em] text-[10px] sm:text-sm font-medium uppercase tracking-wider text-[#2a0f1c]/70 leading-tight">{(() => { const w = s.label.split(" "); const k = Math.ceil(w.length / 2); return <><span className="block">{w.slice(0, k).join(" ")}</span><span className="block">{w.slice(k).join(" ")}</span></>; })()}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
