import type { Metadata } from "next";
import "./globals.css";
import { fonts, site } from "@/data/data";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description:
    "Veyra Legal is a premier law firm of Advocates & Legal Consultants specializing in Supreme Court litigation, corporate & M&A advisory, commercial arbitration, and regulatory defense.",
  icons: { icon: "/logo-icon.webp", apple: "/logo-icon.webp" },
};

// HTML root classes with scrollbar, typography tokens, and noise texture in pure Tailwind CSS
const htmlClass = [
  "scroll-smooth overflow-x-clip max-w-[100vw] bg-[#1e0a14] [scrollbar-gutter:stable]",
  "[&::-webkit-scrollbar]:w-[9px] [&::-webkit-scrollbar-track]:bg-[#12060c] [&::-webkit-scrollbar-thumb]:rounded-[9px] [&::-webkit-scrollbar-thumb]:bg-[#b98a3e]",
  "[--font-title:'Fraunces',Georgia,serif]",
  "[--font-body:'Manrope',system-ui,sans-serif]",
  "[--grain:url('data:image/svg+xml,%3Csvg_xmlns=%27http://www.w3.org/2000/svg%27_width=%27160%27_height=%27160%27%3E%3Cfilter_id=%27n%27%3E%3CfeTurbulence_type=%27fractalNoise%27_baseFrequency=%27.9%27_numOctaves=%272%27/%3E%3C/filter%3E%3Crect_width=%27100%25%27_height=%27100%25%27_filter=%27url(%23n)%27/%3E%3C/svg%3E')]",
].join(" ");

// Body styling with typography and interaction defaults
const bodyClass = [
  "overflow-x-clip max-w-[100vw] bg-[#1e0a14] font-[family-name:var(--font-body)] text-[#1e0a14] antialiased",
  "selection:bg-[#b98a3e] selection:text-[#12060c]",
  "md:cursor-none md:[&_a]:cursor-none md:[&_button]:cursor-none md:[&_input]:cursor-none md:[&_select]:cursor-none md:[&_textarea]:cursor-none",
  "[&_:where(h1,h2,h3,h4)]:font-[family-name:var(--font-title)]",
].join(" ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={htmlClass}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.googleFontsHref || fonts.googleFontsUrl} />
      </head>
      <body className={bodyClass}>
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
