import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Research Blog — Prism Peptides" };

const articles = [
  { slug: "bpc-157-mechanisms", title: "BPC-157: Mechanisms of Action in Tissue Repair Models", excerpt: "A review of the angiogenic, anti-inflammatory, and tendon-to-bone healing pathways activated by BPC-157 in preclinical in vitro and animal models.", category: "Peptides", date: "2026-05-18", readTime: "8 min" },
  { slug: "retatrutide-triple-agonism", title: "Retatrutide: Triple Receptor Agonism and Its Metabolic Implications", excerpt: "How simultaneous GLP-1R, GIPR, and GcgR activation differs from dual or single incretin agonists — and why Phase 3 data warrants attention.", category: "Metabolics", readTime: "11 min", date: "2026-05-10" },
  { slug: "epithalon-telomerase", title: "Epithalon and Telomerase Activation: What the Research Shows", excerpt: "An overview of Khavinson's Ala-Glu-Asp-Gly tetrapeptide and the pineal bioregulator model — separating published findings from speculation.", category: "Bioregulators", readTime: "9 min", date: "2026-04-28" },
  { slug: "semax-bdnf", title: "Semax vs. N-Acetyl Semax Amidate: Potency, Stability, and BDNF Upregulation", excerpt: "Comparing the two major Semax variants used in CNS research — how the N-acetyl and C-terminal amidation modifications affect pharmacokinetics and BDNF induction.", category: "Neuroactives", readTime: "7 min", date: "2026-04-15" },
  { slug: "coa-reading-guide", title: "How to Read a Peptide Certificate of Analysis", excerpt: "A practical guide for laboratory researchers: what HPLC chromatograms and MS spectra tell you, what to check before using a vial, and common red flags.", category: "Quality", readTime: "6 min", date: "2026-04-02" },
  { slug: "nad-plus-sirtuin", title: "NAD+ and Sirtuin Biology: Cellular Energy Research Overview", excerpt: "From Warburg metabolism to SIRT1 activation — how NAD+ depletion and repletion affect mitochondrial function in aging research models.", category: "Longevity", readTime: "10 min", date: "2026-03-21" },
];

const categoryColors: Record<string, string> = {
  Peptides: "text-[var(--color-teal)] bg-[var(--color-teal)]/10 border-[var(--color-teal)]/25",
  Metabolics: "text-violet-400 bg-violet-500/10 border-violet-500/25",
  Bioregulators: "text-amber-400 bg-amber-500/10 border-amber-500/25",
  Neuroactives: "text-blue-400 bg-blue-500/10 border-blue-500/25",
  Quality: "text-green-400 bg-green-500/10 border-green-500/25",
  Longevity: "text-pink-400 bg-pink-500/10 border-pink-500/25",
};

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-3">Research Library</p>
        <h1 className="text-4xl font-black text-white mb-4">Research Articles</h1>
        <p className="text-[var(--color-muted)] text-lg max-w-2xl">
          Mechanism reviews, compound comparisons, and quality guides — written for researchers, cited from published literature.
        </p>
      </div>

      {/* Featured */}
      <div className="mb-12">
        <Link href={`/blog/${articles[0].slug}`} className="block group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-8 hover:border-[var(--color-teal)]/40 transition-all">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${categoryColors[articles[0].category]}`}>{articles[0].category}</span>
            <span className="text-xs text-[var(--color-subtle)]">{articles[0].readTime} read</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-3 group-hover:text-[var(--color-teal)] transition-colors">{articles[0].title}</h2>
          <p className="text-[var(--color-muted)] leading-relaxed max-w-3xl">{articles[0].excerpt}</p>
          <p className="text-xs text-[var(--color-subtle)] mt-4">{articles[0].date}</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.slice(1).map((a) => (
          <Link key={a.slug} href={`/blog/${a.slug}`} className="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-[var(--color-teal)]/40 transition-all flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${categoryColors[a.category]}`}>{a.category}</span>
              <span className="text-xs text-[var(--color-subtle)]">{a.readTime}</span>
            </div>
            <h3 className="font-bold text-white mb-2 group-hover:text-[var(--color-teal)] transition-colors leading-snug flex-1">{a.title}</h3>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed line-clamp-2 mb-3">{a.excerpt}</p>
            <p className="text-xs text-[var(--color-subtle)]">{a.date}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
