"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { hero, fadeUp, stagger, wordReveal } from "@/data/data";
import Counter from "./ui/Counter";
import Typewriter from "./ui/Typewriter";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#1e0a14] pb-8 sm:pb-12 lg:pb-16 pt-24 sm:pt-32 lg:pt-36">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 relative grid items-center gap-8 lg:gap-12 lg:grid-cols-12">
        <motion.div variants={stagger(0.1, 0.2)} initial="hidden" animate="show" className="text-center lg:col-span-7 lg:text-left lg:-mt-4">
          <motion.span variants={fadeUp} className="inline-flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#b98a3e] whitespace-nowrap max-w-full before:content-[''] before:h-px before:w-6 sm:before:w-10 before:bg-[#b98a3e] before:shrink-0">{hero.eyebrow}</motion.span>

          <h1 className="font-[family-name:var(--font-title)] text-[1.85rem] font-semibold sm:text-[2.5rem] lg:text-[2.85rem] xl:text-[3.25rem] tracking-tight mt-3.5 text-white leading-[1.14]">
            {hero.words.map((w, k) => (
              <span key={k} className="mr-[0.22em] inline-block overflow-hidden align-baseline pb-[0.22em] -mb-[0.22em]">
                <motion.span variants={wordReveal} className="inline-block leading-[1.14] pb-[0.05em]">
                  {k === hero.words.length - 1 ? (
                    <motion.span
                      className="inline-block bg-[linear-gradient(100deg,#b98a3e_20%,#fff3cf_45%,#d9b36c_55%,#b98a3e_80%)] bg-[length:220%_100%] bg-clip-text text-transparent italic"
                      animate={{ backgroundPosition: ["0% 0%", "-220% 0%"] }}
                      transition={{ duration: 4.5, ease: "linear", repeat: Infinity }}
                    >
                      {w}
                    </motion.span>
                  ) : (
                    w
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={fadeUp} className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-white/85 lg:justify-start">
            <span className="grid h-6 w-6 sm:h-7 sm:w-7 place-items-center rounded-full bg-[#d9b36c] text-[#12060c] shadow-md shadow-[#b98a3e]/20 transition-all duration-300 hover:bg-white hover:scale-105"><CheckCircle2 size={15} /></span>
            <span>{hero.advocatesPrefix || "Advocates in"}</span>
            <Typewriter words={hero.rotating} className="inline-block min-w-0 sm:min-w-[12rem] font-semibold text-[#f1dcae]" />
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-[390px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-[4px] sm:border-[5px] border-[#d9b36c]/70 shadow-2xl shadow-[#b98a3e]/20 bg-forest-950">
            <Image src={hero.floatImage} alt="Senior legal counsel at work" fill priority sizes="(max-width:1024px) 90vw, 40vw" className="object-cover" />
          </div>

          <div className="absolute -bottom-4 -left-2 h-28 w-28 overflow-hidden rounded-full border-[4px] sm:border-[5px] border-[#1e0a14] shadow-xl sm:-bottom-6 sm:-left-10 sm:h-40 sm:w-40 bg-forest-950">
            <Image src={hero.image} alt="Veyra Legal chambers and law library" fill sizes="200px" className="object-cover" />
          </div>

          <div className="absolute right-0 top-2 h-24 w-24 sm:-right-8 sm:top-4 sm:h-32 sm:w-32 pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="h-full w-full"
            >
              <svg viewBox="0 0 200 200" className="h-full w-full text-[#f1dcae]">
                <defs><path id="heroCircle" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" /></defs>
                <text fontSize="16" letterSpacing="2.2" fill="currentColor" className="font-[family-name:var(--font-body)] font-bold uppercase">
                  <textPath href="#heroCircle">{hero.circleText || "Litigation • Corporate • Arbitration • Counsel • "}</textPath>
                </text>
              </svg>
            </motion.div>
            <span className="absolute inset-0 m-auto grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-full bg-[#12060c] font-[family-name:var(--font-title)] font-semibold text-[#d9b36c] text-xs sm:text-sm shadow-md border border-[#d9b36c]/40">{hero.circleMonogram || "VL"}</span>
          </div>

          <div className="hidden sm:block absolute -right-2 sm:-right-8 bottom-10 rounded-2xl bg-[#d9b36c] px-4 py-3 sm:px-5 sm:py-3.5 text-[#12060c] shadow-2xl">
            <p className="font-[family-name:var(--font-title)] text-2xl sm:text-3xl font-semibold text-[#12060c]"><Counter to={hero.badge.number || 25} suffix={hero.badge.suffix || "+"} /></p>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#12060c]/70">{hero.badge.label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
