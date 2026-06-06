import type { Metadata } from "next";

export const metadata: Metadata = { title: "Why Prism Peptides — Our Quality Standards" };

const standards = [
  { icon: "🔬", title: "HPLC Analysis", body: "High-Performance Liquid Chromatography quantifies purity to ≥98% minimum on every vial. We publish the exact percentage — not just a pass/fail." },
  { icon: "⚖️", title: "Mass Spectrometry", body: "MS confirms molecular weight and compound identity. A peptide can pass HPLC and still be the wrong compound. We verify both." },
  { icon: "🏛️", title: "3 Independent Labs", body: "Each batch is tested by three separate, unaffiliated laboratories — not our own internal QC. Concordant results before any product ships." },
  { icon: "📄", title: "COA Library", body: "Every Certificate of Analysis is published in our public COA Library. Scan the QR on your vial label to view the specific lot-level report." },
  { icon: "🏭", title: "USA Lyophilized", body: "Peptides are lyophilized (freeze-dried) in our domestic ISO-certified partner facility under argon gas. Cold chain maintained through dispatch." },
  { icon: "💳", title: "HSA / FSA Eligible", body: "Qualified laboratory supplies are HSA/FSA eligible. Use pre-tax dollars for your research purchasing — we provide compliant receipts." },
];

const faqs = [
  { q: "What does 'Research Use Only' mean?", a: "RUO compounds are sold exclusively for in vitro laboratory research by qualified researchers. They are not drugs, dietary supplements, or approved for human use by any regulatory body." },
  { q: "How do I access my Certificate of Analysis?", a: "Every order includes a COA link in your confirmation email. You can also scan the QR code on the vial label, or browse our public COA Library at /coa-library." },
  { q: "What is the minimum purity you guarantee?", a: "We guarantee ≥98% purity on all compounds. Many of our products test at ≥99%. The exact percentage is published in the lot-specific COA." },
  { q: "Do you offer wholesale pricing?", a: "Yes. Qualified research institutions and labs purchasing in volume can apply for wholesale pricing. Contact us at wholesale@prismpeptides.com with your institution details." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-teal)]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-4">Why Prism Peptides</p>
          <h1 className="text-5xl font-black text-white mb-6 max-w-3xl">Built Around the Lab,<br />Not the Marketing Department.</h1>
          <p className="text-xl text-[var(--color-muted)] leading-relaxed max-w-2xl">
            We started Prism because we saw too many suppliers publishing purity claims without showing the data. Every number we publish comes from a real lab report. Full stop.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-4">Quality Protocol</p>
        <h2 className="text-3xl font-black text-white mb-12">Every Compound, Every Batch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((s) => (
            <div key={s.title} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-7 hover:border-[var(--color-teal)]/30 transition-colors">
              <span className="text-4xl block mb-5">{s.icon}</span>
              <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-4 text-center">Common Questions</p>
          <h2 className="text-3xl font-black text-white mb-12 text-center">About Our Standards</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-[var(--color-border)] pb-6 last:border-0">
                <h3 className="text-base font-bold text-white mb-2">{f.q}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
