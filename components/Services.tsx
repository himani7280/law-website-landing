"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services, slugify } from "@/data/data";
import Icon from "./ui/Icon";
import Img from "./ui/Img";
import SectionHead from "./ui/SectionHead";

const tones = ["bg-[#f8f1e7]", "bg-[#ecdcae]", "bg-white", "bg-[#f1dcae]", "bg-[#fff6df]", "bg-[#f8f1e7]"];

export default function Services({ limit }: { limit?: number }) {
  const items = limit ? services.items.slice(0, limit) : services.items;

  return (
    <section className="py-10 sm:py-12 lg:pt-12 lg:pb-14 relative bg-[#1e0a14]">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#b98a3e]/10 blur-[120px]" />
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 relative">
        <SectionHead eyebrow={services.eyebrow} title={services.title} light center className="mb-6 sm:mb-8 max-w-2xl mx-auto text-center" />

        <div className="pb-4">
          {items.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ top: 90 + i * 12 }}
              className={`group sticky mb-6 grid overflow-hidden rounded-[2rem] text-[#1e0a14] shadow-2xl shadow-black/30 md:grid-cols-[1.1fr_0.9fr] ${tones[i % tones.length]}`}
            >
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="[-webkit-text-stroke:1.5px_currentColor] text-transparent font-[family-name:var(--font-title)] text-6xl font-bold text-[#1e0a14]/70 sm:text-7xl">0{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#1e0a14] text-[#d9b36c] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#d9b36c] group-hover:text-[#12060c]"><Icon name={s.icon} size={26} /></span>
                </div>
                <div className="mt-10">
                  <h3 className="font-[family-name:var(--font-title)] text-3xl font-semibold sm:text-4xl text-forest-950">{s.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-[#1e0a14]/85 font-medium">{s.text}</p>
                  <Link href={`/practice-areas/${slugify(s.title)}`} className="group/btn mt-7 inline-flex items-center gap-3 rounded-full bg-[#1e0a14] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-md hover:bg-forest-950 transition">
                    {(services as any).ctaLabel || "Explore practice area"}
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d9b36c] text-[#12060c] transition-all duration-300 group-hover/btn:rotate-45 group-hover/btn:bg-[#f1dcae]"><ArrowUpRight size={16} /></span>
                  </Link>
                </div>
              </div>
              <div className="relative min-h-[240px] overflow-hidden md:min-h-[340px]">
                <Img src={s.image} alt={s.title} sizes="(max-width:768px) 100vw, 40vw" className="transition-transform duration-[1400ms] group-hover:scale-110" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
