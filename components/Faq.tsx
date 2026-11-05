"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "@/data/data";
import SectionHead from "./ui/SectionHead";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-10 sm:py-12 lg:pt-12 lg:pb-14 bg-white">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 grid items-start gap-10 lg:gap-12 lg:grid-cols-12">
        {/* Left Column: Fixed at the top, perfectly static, zero layout shift or movement */}
        <div className="w-full min-w-0 lg:col-span-5 flex flex-col gap-5 sm:gap-6">
          <SectionHead eyebrow={faq.eyebrow} title={faq.title} className="mb-0" />
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#1e0a14]/10 shadow-lg [transform:translateZ(0)] isolate bg-[#12060c]">
            <Image
              src={(faq as { image?: string }).image || "/banner-lady-justice.webp"}
              alt="Legal Representation & Chambers"
              fill
              sizes="(max-width:1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12060c]/80 via-[#12060c]/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#f1dcae]">{(faq as any).cardSubtitle || "Confidential Legal Advisory"}</span>
              <p className="mt-1 font-[family-name:var(--font-title)] text-lg font-semibold">{(faq as any).cardTitle || "Have Specific Case Questions?"}</p>
              <p className="mt-0.5 text-xs text-white/75">{(faq as any).cardDescription || "Our Senior Advocates evaluate case briefs under strict privilege."}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Independent 7-column span */}
        <div className="w-full min-w-0 lg:col-span-7 space-y-3.5 sm:space-y-4">
          {faq.items.map((f, i) => {
            const on = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  on ? "border-[#b98a3e] bg-[#f8f1e7]" : "border-[#1e0a14]/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  className="group/faq flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                >
                  <span className="font-[family-name:var(--font-title)] text-base sm:text-lg text-[#1e0a14] leading-snug">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: on ? 135 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#1e0a14] text-[#d9b36c] transition-all duration-300 group-hover/faq:scale-105 group-hover/faq:bg-[#d9b36c] group-hover/faq:text-[#12060c] shadow-xs"
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#2a0f1c]/75">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
