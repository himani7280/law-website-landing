"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/data/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#home");
  const ctaHref: string = (site as any).cta?.href || "#contact";
  const ctaId = ctaHref.slice(1);
  const active = (h: string) => h === current;
  const ctaActive = current === ctaHref;

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    const ids = [...nav.map((n) => n.href.slice(1)), ctaId];
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let found = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      setCurrent("#" + found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-2 sm:top-4 z-50 px-2 sm:px-4 xl:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#d9b36c]/30 bg-[#12060c]/95 px-3 sm:px-4 xl:px-6 py-1.5 sm:py-2 text-white shadow-2xl shadow-black/25 backdrop-blur-xl">
        <a href="#home" className="flex items-center pl-0.5 sm:pl-1 xl:pl-2 shrink-0" aria-label={`${site.name} - ${site.tagline}`}>
          <Image
            src={site.logo}
            alt={`${site.name} - ${site.tagline}`}
            width={280}
            height={80}
            className="h-10 sm:h-12 md:h-13 lg:h-11 xl:h-[3.65rem] w-auto max-w-[150px] sm:max-w-[220px] lg:max-w-[170px] xl:max-w-[290px] object-contain transition-transform duration-300 hover:scale-105"
            priority
          />
        </a>

        <nav className="hidden items-center gap-0 lg:gap-0.5 xl:gap-1 lg:flex shrink min-w-0">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="relative rounded-full px-2 py-1 text-[12px] xl:px-3.5 xl:py-1.5 xl:text-sm font-medium text-white/80 transition hover:text-white whitespace-nowrap">
              {active(n.href) && (
                <span className="absolute inset-0 rounded-full bg-white/15" />
              )}
              <span className="relative">{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a href={ctaHref} className={`group hidden items-center gap-1.5 lg:gap-2 rounded-full py-1.5 pl-3 pr-1 text-xs xl:pl-4 xl:pr-1.5 xl:text-sm font-semibold text-[#12060c] transition hover:bg-[#f1dcae] sm:flex whitespace-nowrap ${ctaActive ? "bg-[#f1dcae] ring-2 ring-[#d9b36c]/60 scale-105" : "bg-[#d9b36c]"}`}>
            <span>{(site as any).cta?.label || "Book a Consultation"}</span>
            <span className="grid h-6 w-6 xl:h-7 xl:w-7 place-items-center rounded-full bg-[#12060c] text-[#d9b36c] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#1e0a14]">
              <ArrowUpRight size={14} />
            </span>
          </a>
          <button aria-label="Menu" onClick={() => setOpen(true)} className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-[#d9b36c] hover:text-[#12060c] lg:hidden">
            <Menu size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-[85vw] max-w-sm flex-col justify-between border-l border-[#d9b36c]/25 bg-[#12060c] p-6 text-white shadow-2xl overflow-y-auto sm:w-[380px]"
              aria-label="Mobile Navigation Drawer"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={200}
                  height={60}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#d9b36c] hover:bg-[#d9b36c] hover:text-[#12060c]"
                >
                  <X size={19} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="my-6 flex flex-1 flex-col justify-center space-y-1">
                {nav.map((n, i) => {
                  const isCurrent = active(n.href);
                  return (
                    <motion.div
                      key={n.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.04 }}
                    >
                      <a
                        href={n.href}
                        onClick={() => setOpen(false)}
                        className={`group flex items-center justify-between rounded-xl px-3.5 py-3 transition-colors ${
                          isCurrent
                            ? "bg-[#d9b36c]/15 text-[#f1dcae] font-semibold border-l-2 border-[#d9b36c]"
                            : "text-white/85 hover:bg-white/5 hover:text-[#f1dcae]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[11px] font-semibold text-[#d9b36c]/70 tracking-widest">0{i + 1}</span>
                          <span className="font-[family-name:var(--font-title)] text-base sm:text-lg">{n.label}</span>
                        </span>
                        <ArrowUpRight size={16} className={`transition-all ${isCurrent ? "opacity-100 text-[#d9b36c]" : "opacity-0 group-hover:opacity-100 text-[#d9b36c]"}`} />
                      </a>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer footer */}
              <div className="border-t border-white/10 pt-5">
                <motion.a
                  href={ctaHref}
                  whileHover={{ backgroundPosition: ["-200% 0%", "200% 0%"], transition: { duration: 4, ease: "linear", repeat: Infinity } }}
                  onClick={() => setOpen(false)}
                  className={`relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#b98a3e] via-[#d9b36c] to-[#b98a3e] bg-[length:200%_100%] px-5 py-3 text-sm font-semibold text-[#12060c] shadow-lg shadow-[#b98a3e]/30 transition-transform duration-300 hover:scale-[1.04] ${ctaActive ? "ring-2 ring-[#f1dcae]" : ""}`}
                >
                  {(site as any).cta?.label || "Book a Consultation"}
                </motion.a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
