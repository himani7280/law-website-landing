"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/data";
import Img from "./ui/Img";
import SectionHead from "./ui/SectionHead";

export default function Portfolio() {
  const list = portfolio.items;
  const track = [...list, ...list];

  // Endless marquee: one full loop (half the track) every `list.length * 7` seconds; pauses on hover.
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const loopSeconds = Math.max(list.length, 1) * 7;

  useAnimationFrame((_, delta) => {
    const el = trackRef.current;
    if (!el || paused.current) return;
    const half = el.scrollWidth / 2;
    if (!half) return;
    let next = x.get() - (half / (loopSeconds * 1000)) * delta;
    if (next <= -half) next += half;
    x.set(next);
  });

  return (
    <section className="py-8 sm:py-12 lg:py-16 overflow-hidden bg-[#f8f1e7]">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6">
        <div className="mb-6 sm:mb-8 text-center">
          <SectionHead eyebrow={portfolio.eyebrow} title={portfolio.title} center />
        </div>
      </div>

      {/* endless auto-sliding strip – pauses on hover */}
      <div
        className="group relative [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
        onMouseEnter={() => { paused.current = true; }}
        onMouseLeave={() => { paused.current = false; }}
      >
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-start">
          {track.map((p, i) => (
            <article key={i} aria-hidden={i >= list.length} className="group/card w-[270px] shrink-0 pr-6 sm:w-[340px]">
              <div className="relative overflow-hidden rounded-[1.75rem] aspect-[4/5] bg-forest-950 [transform:translateZ(0)] isolate">
                <Img src={p.image} alt={p.title} sizes="340px" className="transition-transform duration-[1400ms] group-hover/card:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12060c]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f8f1e7] px-3 py-1 text-xs font-semibold text-[#1e0a14] shadow-sm">{p.cat}</span>
                <span className="absolute right-4 top-4 grid h-11 w-11 -translate-y-2 place-items-center rounded-full bg-[#d9b36c] text-[#12060c] opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100 hover:bg-[#12060c] hover:text-[#d9b36c]"><ArrowUpRight size={18} /></span>
                <p className="absolute bottom-4 left-5 translate-y-3 font-semibold text-[#f1dcae] opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100">{p.result}</p>
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-snug text-forest-950">{p.title}</h3>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
