import type { Metadata } from "next";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "COA Library — Prism Peptides" };

export default function COALibraryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-3">Transparency</p>
        <h1 className="text-4xl font-black text-white mb-4">COA Library</h1>
        <p className="text-[var(--color-muted)] text-lg max-w-2xl">
          Every Certificate of Analysis from every batch — publicly accessible. Search by compound or lot number. Scan the QR on your vial to jump directly to your lot.
        </p>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
        {[
          { step: "01", title: "Batch Manufactured", body: "Each lot is manufactured at our ISO-certified partner facility under inert gas." },
          { step: "02", title: "Triple-Lab Tested", body: "HPLC + MS analysis at 3 independent labs. All results must concur before shipping." },
          { step: "03", title: "COA Published Here", body: "Lot-specific COA is uploaded to this library and linked via QR code on the vial." },
        ].map((s) => (
          <div key={s.step} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-7">
            <p className="text-4xl font-black text-[var(--color-teal)]/30 mb-3">{s.step}</p>
            <h3 className="font-bold text-white mb-2">{s.title}</h3>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      {/* Product COA list */}
      <h2 className="text-xl font-black text-white mb-6">All Compounds</h2>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between px-6 py-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-teal)]/30 transition-colors group">
            <div className="flex items-center gap-4">
              <span className="text-2xl">{p.emoji}</span>
              <div>
                <p className="text-sm font-bold text-white group-hover:text-[var(--color-teal)] transition-colors">{p.name}</p>
                <p className="text-xs text-[var(--color-subtle)] capitalize">{p.category} · {p.purity} purity</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-[var(--color-subtle)] hidden sm:block">Lot: PRZ-2026-{p.id.slice(0, 6).toUpperCase()}</span>
              <button className="text-xs font-bold text-[var(--color-teal)] border border-[var(--color-teal)]/30 px-3 py-1.5 rounded-full hover:bg-[var(--color-teal)]/10 transition-colors">
                View COA →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl text-center">
        <p className="text-sm text-[var(--color-muted)]">
          Can&apos;t find your lot? Email <span className="text-[var(--color-teal)]">coa@prismpeptides.com</span> with your order number and we will retrieve it within 2 business hours.
        </p>
      </div>
    </div>
  );
}
