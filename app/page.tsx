import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getFeatured, getNew, categories } from "@/lib/products";

const trustBadges = [
  { icon: "🔬", label: "HPLC + MS Verified", sub: "Every batch, every compound" },
  { icon: "📄", label: "COA Included", sub: "Certificate of Analysis with every order" },
  { icon: "🏭", label: "USA Lyophilized", sub: "ISO-certified domestic facility" },
  { icon: "⚡", label: "Fast Dispatch", sub: "Orders ship within 24–48 hours" },
];

const stats = [
  { value: "40+", label: "Compounds" },
  { value: "≥98%", label: "Purity Floor" },
  { value: "3rd", label: "Party Tested" },
  { value: "48h", label: "Dispatch" },
];

export default function HomePage() {
  const featured = getFeatured();
  const newProducts = getNew();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[var(--color-teal)]/5 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[var(--color-violet)]/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[var(--color-teal)]/4 rounded-full blur-[80px]" />
        </div>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "linear-gradient(var(--color-teal) 1px, transparent 1px), linear-gradient(90deg, var(--color-teal) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
          <div className="inline-flex items-center gap-2 bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/25 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] animate-pulse" />
            <span className="text-xs font-bold text-[var(--color-teal)] uppercase tracking-widest">Research Use Only</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6 max-w-4xl">
            The Precision Standard<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-teal)] to-[var(--color-violet)]">
              for Peptide Research
            </span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-muted)] leading-relaxed max-w-2xl mb-10">
            HPLC + Mass Spectrometry verified peptides, bioregulators, and neuroactives — triple-tested across independent labs so you can focus on the science.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-teal)] text-black font-bold text-base hover:brightness-110 transition-all">
              Browse Catalog
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link href="/coa-library" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[var(--color-border)] text-white font-bold text-base hover:border-[var(--color-teal)]/50 hover:bg-[var(--color-surface)] transition-all">
              View COA Library
            </Link>
          </div>
          <div className="flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black text-white">{s.value}</p>
                <p className="text-xs text-[var(--color-subtle)] uppercase tracking-widest mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-4">
                <span className="text-3xl flex-shrink-0">{b.icon}</span>
                <div>
                  <p className="text-sm font-bold text-white">{b.label}</p>
                  <p className="text-xs text-[var(--color-subtle)]">{b.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-2">Research Categories</p>
            <h2 className="text-3xl font-black text-white">Browse by Type</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-[var(--color-teal)] hover:underline">All products →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?cat=${cat.id}`} className="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-[var(--color-teal)]/40 hover:bg-[var(--color-surface-2)] transition-all duration-200">
              <span className="text-4xl block mb-4">{cat.emoji}</span>
              <h3 className="font-bold text-white mb-1 group-hover:text-[var(--color-teal)] transition-colors">{cat.label}</h3>
              <p className="text-xs text-[var(--color-subtle)] leading-relaxed">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-2">Top Compounds</p>
            <h2 className="text-3xl font-black text-white">Most Researched</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-[var(--color-teal)] hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {newProducts.length > 0 && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-2">Just Added</p>
                <h2 className="text-3xl font-black text-white">New Arrivals</h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-[var(--color-teal)] hover:underline">View all new →</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {newProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-teal)]/5 via-transparent to-[var(--color-violet)]/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-4">Why Prism Peptides</p>
            <h2 className="text-4xl font-black text-white mb-6">Purity Is a Lab Report,<br />Not a Marketing Claim.</h2>
            <p className="text-[var(--color-muted)] text-lg leading-relaxed mb-10">
              Every compound is tested by three independent labs. HPLC confirms purity. Mass Spectrometry confirms identity. The COA is yours before you open the vial.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-10">
              {[{ n: "3", label: "Independent labs per batch" }, { n: "100%", label: "Batches with full COA" }, { n: "48h", label: "Max dispatch time" }].map((s) => (
                <div key={s.label} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6">
                  <p className="text-4xl font-black text-[var(--color-teal)] mb-2">{s.n}</p>
                  <p className="text-sm text-[var(--color-muted)]">{s.label}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[var(--color-teal)]/40 text-[var(--color-teal)] font-bold hover:bg-[var(--color-teal)]/10 transition-all">
              Our Quality Standards →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-2)]">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-xs text-[var(--color-subtle)] leading-relaxed">
            ⚠️ <strong className="text-[var(--color-muted)]">Research Use Only.</strong> All products are for in vitro laboratory research by qualified researchers only. Not for human or animal consumption. Not FDA approved. Not dietary supplements or drugs.
          </p>
        </div>
      </section>
    </>
  );
}
