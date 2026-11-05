"use client";
import { band } from "@/data/data";
import ParallaxBg from "./ui/ParallaxBg";
import Reveal from "./ui/Reveal";

export default function QuoteBand() {
  return (
    <ParallaxBg src={band.image} overlay="bg-[#12060c]/70" className="py-20 sm:py-28">
      <Reveal className="w-full px-3 sm:px-6 text-center max-w-4xl mx-auto">
        <p className="font-[family-name:var(--font-title)] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal italic text-white/95 leading-relaxed sm:leading-relaxed">“{band.quote}”</p>
        <p className="bg-[linear-gradient(100deg,#b98a3e_20%,#fff3cf_45%,#d9b36c_55%,#b98a3e_80%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-shimmerText mt-4 sm:mt-5 font-[family-name:var(--font-title)] text-base sm:text-lg lg:text-xl font-semibold tracking-wide">{band.by}</p>
      </Reveal>
    </ParallaxBg>
  );
}
