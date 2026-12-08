"use client";
import Image from "next/image";
import { team } from "@/data/data";
import SectionHead from "./ui/SectionHead";

export default function Team() {
  const members = team.members.slice(0, 4);

  return (
    <section id="team" className="py-8 sm:py-12 lg:py-16 relative overflow-hidden bg-[#12060c] text-white">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#b98a3e]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[500px] w-[500px] rounded-full bg-[#d9b36c]/10 blur-[140px]" />

      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 relative">
        <SectionHead eyebrow={team.eyebrow} title={team.title} light center />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 w-full">
          {members.map((m, idx) => {
            const isSecondRow = idx >= 4;
            const roundClass = isSecondRow
              ? "rounded-t-[999px] rounded-b-2xl lg:rounded-b-[999px] lg:rounded-t-2xl"
              : "rounded-t-[999px] rounded-b-2xl";

            return (
              <div
                key={m.id}
                className={`group relative aspect-[3/4.2] sm:aspect-[3/4.5] w-full max-w-[280px] xs:max-w-[300px] sm:max-w-[320px] lg:max-w-none mx-auto overflow-hidden [transform:translateZ(0)] isolate bg-[#12060c] transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#d9b36c]/20 ${roundClass}`}
              >
                {/* Image */}
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark bottom gradient overlay - visible by default on mobile/responsive for legibility, hover-only on desktop */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#12060c] from-15% via-[#12060c]/90 via-55% to-transparent z-10 transition-opacity duration-300 opacity-95 lg:opacity-0 lg:group-hover:opacity-100"
                />

                {/* Frame border overlay */}
                <div className={`pointer-events-none absolute inset-0 z-30 border border-[#d9b36c]/30 transition-colors duration-500 group-hover:border-[#d9b36c] ${roundClass}`} />

                {/* Top Experience Pill - Centered at dome apex so arch curve never cuts or clips it */}
                <span className="absolute top-4 sm:top-4.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-[#12060c]/85 backdrop-blur-md px-3 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-[#f1dcae] border border-[#d9b36c]/35 shadow-lg transition-transform duration-300 group-hover:scale-105 pointer-events-none">
                  {m.experience}
                </span>

                {/* Text details: Visible by default on mobile/responsive, reveals on hover on desktop */}
                <div
                  className={`absolute z-20 text-white opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 pointer-events-none ${
                    isSecondRow
                      ? "bottom-4 left-4 right-4 text-center px-1 lg:bottom-11"
                      : "bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 text-left"
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#d9b36c] block">
                    {m.role}
                  </span>
                  <h4 className="font-[family-name:var(--font-title)] text-base sm:text-lg lg:text-xl font-bold leading-tight text-white group-hover:text-[#f1dcae] transition-colors mt-0.5 sm:mt-1">
                    {m.name}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-white/80 line-clamp-1 mt-0.5 sm:mt-1 font-medium">
                    {m.specialty}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
