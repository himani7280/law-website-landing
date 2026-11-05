"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { contact, site, fadeLeft, fadeRight, fadeUp, stagger } from "@/data/data";
import Reveal from "./ui/Reveal";
import SectionHead from "./ui/SectionHead";

const field =
  "w-full rounded-xl border border-[#1e0a14]/15 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#b98a3e] focus:ring-2 focus:ring-[#d9b36c]/30";

export default function Contact() {
  const router = useRouter();
  useEffect(() => { router.prefetch("/thank-you"); }, [router]);
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    router.push("/thank-you");
    setTimeout(() => {
      window.location.href = "/thank-you";
    }, 250);
  };

  const contactItems = [
    { Icon: Phone, label: (contact as any).items?.[0]?.label || "Call Us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { Icon: Mail, label: (contact as any).items?.[1]?.label || "Email Us", value: site.email, href: `mailto:${site.email}` },
    { Icon: MapPin, label: (contact as any).items?.[2]?.label || "Chambers Location", value: site.address, href: "#map" },
  ];

  return (
    <section className="py-10 sm:py-12 lg:pt-12 lg:pb-14 bg-[#f8f1e7]">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-2">
          <Reveal variants={fadeLeft} className="h-full">
            <div className="flex flex-col justify-between h-full">
              <SectionHead
                eyebrow={(contact as any).eyebrow || "Contact Chambers"}
                title={(contact as any).title || "Confidential\nConsultation"}
                text={(contact as any).text || "Facing high-stakes commercial litigation, regulatory scrutiny, or complex corporate transactions? Reach out directly and our Senior Advocates will review your brief."}
                className="mb-6 sm:mb-8"
              />
              <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid gap-3.5 sm:grid-cols-1">
                {contactItems.map(({ Icon, label, value, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="group flex items-start gap-4 rounded-2xl border border-[#1e0a14]/10 bg-white p-4.5 sm:p-5 transition-colors hover:border-[#b98a3e] hover:shadow-lg hover:shadow-[#b98a3e]/10"
                  >
                    <span className="shrink-0 flex items-center justify-center h-11 w-11 aspect-square rounded-full bg-[#1e0a14] text-[#d9b36c] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#d9b36c] group-hover:text-[#12060c] shadow-sm">
                      <Icon size={20} className="shrink-0" />
                    </span>
                    <div className="overflow-hidden">
                      <h3 className="text-base font-semibold text-forest-950 transition-colors duration-300 group-hover:text-[#8f6a2a]">{label}</h3>
                      <p className="mt-0.5 break-words text-sm text-[#1e0a14]/85 leading-relaxed font-medium">{value}</p>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </Reveal>

          <Reveal variants={fadeRight} className="h-full">
            <form onSubmit={submit} className="h-full flex flex-col justify-between space-y-3.5 rounded-3xl bg-white p-6 shadow-xl shadow-[#1e0a14]/10 sm:p-8 border border-[#1e0a14]/10">
              <div>
                <h3 className="font-[family-name:var(--font-title)] text-2xl font-bold text-[#1e0a14]">{(contact as any).formTitle || "Send Us A Message"}</h3>
                <p className="text-xs text-[#2a0f1c]/70 mt-1">{(contact as any).formSubtitle || "All inquiries are reviewed under strict attorney-client privilege."}</p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 pt-1">
                <input required name="name" placeholder={(contact as any).namePlaceholder || "Full Name"} className={field} />
                <input required type="tel" name="phone" placeholder={(contact as any).phonePlaceholder || "Phone Number"} className={field} />
              </div>
              <input required type="email" name="email" placeholder={(contact as any).emailPlaceholder || "Email Address"} className={field} />
              <input name="subject" placeholder={(contact as any).subjectPlaceholder || "Matter Subject (e.g. Litigation, Corporate Advisory)"} className={field} />
              <textarea required name="message" rows={4} placeholder={(contact as any).messagePlaceholder || "Brief description of the matter..."} className={field} />
              <button type="submit" disabled={busy} className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#b98a3e] via-[#d9b36c] to-[#b98a3e] bg-[length:200%_100%] px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#12060c] shadow-lg shadow-[#b98a3e]/30 transition-transform duration-300 hover:scale-[1.04] hover:animate-shine w-fit disabled:opacity-70 mt-2">
                {busy ? "Sending..." : ((contact as any).submitText || "Send Confidential Message")} <Send size={16} />
              </button>
            </form>
          </Reveal>
        </div>

        {/* Map section */}
        <div id="map" className="mt-16 overflow-hidden rounded-3xl border-2 border-[#d9b36c]/40 bg-[#12060c] shadow-2xl">
          {/* Map header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d9b36c]/20 bg-[#1e0a14] px-4 sm:px-6 py-4 text-white">
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 aspect-square rounded-full bg-[#d9b36c] text-[#12060c] shadow-md">
                <MapPin size={18} className="shrink-0" />
              </span>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-title)] text-base font-bold text-[#f1dcae] truncate">{site.name} Chambers</p>
                <p className="text-xs text-white/70 truncate">{site.address}</p>
              </div>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d9b36c]/50 bg-[#d9b36c]/10 px-4 py-1.5 text-xs font-semibold text-[#f1dcae] transition hover:bg-[#d9b36c] hover:text-[#12060c] shrink-0"
            >
              {(contact as any).openInMaps || "Open in Maps"} <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Map embed */}
          <div className="relative h-[360px] w-full overflow-hidden bg-[#12060c]">
            <iframe
              title={`${site.name} Office`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="h-full w-full border-0 transition duration-700"
              style={{
                filter: "invert(92%) hue-rotate(180deg) brightness(85%) contrast(125%) saturate(160%) sepia(35%)",
              }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
