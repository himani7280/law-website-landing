import Link from "next/link";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-[#f8f1e7] pb-24 pt-36">
      <div className="mx-auto w-full max-w-3xl px-3 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#b98a3e] whitespace-nowrap max-w-full before:content-[''] before:h-px before:w-6 sm:before:w-10 before:bg-[#b98a3e] before:shrink-0">Home</Link>
        <h1 className="font-[family-name:var(--font-title)] text-[1.85rem] leading-[1.14] font-semibold sm:text-[2.5rem] lg:text-[2.85rem] xl:text-[3.25rem] tracking-tight mt-4">{title}</h1>
        <div className="mt-8 space-y-5 leading-relaxed text-[#1e0a14]/80">{children}</div>
      </div>
    </section>
  );
}
