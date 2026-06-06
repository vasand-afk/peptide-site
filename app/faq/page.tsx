import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ — Prism Peptides" };

const faqs = [
  { section: "Ordering", items: [
    { q: "What forms of payment do you accept?", a: "We accept all major credit cards, ACH bank transfer, and cryptocurrency (Bitcoin, ETH, USDC). Crypto orders receive a 10% discount." },
    { q: "Do you offer free shipping?", a: "Yes — free domestic shipping on all orders over $150. Orders under $150 ship for a flat $9.99." },
    { q: "Can I use my HSA or FSA card?", a: "Yes. Qualified laboratory supplies are HSA/FSA eligible. We provide compliant receipts with each order." },
    { q: "What is your refund policy?", a: "If your order is damaged in transit or a product fails our purity guarantee, we offer a full replacement or refund. We do not accept returns on opened vials for safety reasons." },
  ]},
  { section: "Products & Quality", items: [
    { q: "What does ≥98% purity mean?", a: "HPLC analysis measures the percentage of the target compound versus all detected impurities in the sample. ≥98% means at least 98% of the measured content is the specified peptide." },
    { q: "How do I verify my Certificate of Analysis?", a: "Scan the QR code on your vial label, click the COA link in your confirmation email, or browse by lot number in our COA Library at /coa-library." },
    { q: "Are your peptides lyophilized?", a: "Yes. All peptides are supplied as lyophilized (freeze-dried) powder in argon-sealed vials unless otherwise stated. This format maximizes stability and shelf life." },
    { q: "What reconstitution solution should researchers use?", a: "Most peptides reconstitute well in bacteriostatic water. Specific guidance depends on the compound's solubility profile — consult relevant literature for your research compound." },
    { q: "What is the shelf life?", a: "Lyophilized peptides stored at -20°C are typically stable for 24+ months. Reconstituted solutions should be used promptly or stored at 4°C for short-term use." },
  ]},
  { section: "Compliance & Legal", items: [
    { q: "What does 'Research Use Only' mean legally?", a: "RUO compounds are regulated research chemicals sold exclusively for in vitro laboratory use by qualified researchers. They are not drugs, not dietary supplements, and not approved by the FDA or any regulatory agency for human use. Purchasing constitutes your agreement to use them only for legitimate laboratory research." },
    { q: "Can you ship internationally?", a: "We ship to select countries where peptide research chemicals are permitted for import. You are responsible for verifying import legality in your jurisdiction." },
    { q: "Do you sell to individuals without research credentials?", a: "We require all purchasers to affirm they are qualified researchers using products for legitimate in vitro laboratory research. We may request credentials for large orders or certain compounds." },
  ]},
];

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-3">Support</p>
      <h1 className="text-4xl font-black text-white mb-4">Frequently Asked Questions</h1>
      <p className="text-[var(--color-muted)] text-lg mb-16">Can&apos;t find your answer? Email us at <span className="text-[var(--color-teal)]">support@prismpeptides.com</span></p>

      <div className="space-y-16">
        {faqs.map((section) => (
          <div key={section.section}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-subtle)] mb-6 pb-3 border-b border-[var(--color-border)]">{section.section}</h2>
            <div className="space-y-6">
              {section.items.map((f) => (
                <div key={f.q} className="border-b border-[var(--color-border)] pb-6 last:border-0">
                  <h3 className="text-base font-bold text-white mb-2">{f.q}</h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
