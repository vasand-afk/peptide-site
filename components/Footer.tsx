import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-teal)] to-[var(--color-violet)] flex items-center justify-center text-sm font-black text-black">P</div>
              <span className="font-black text-lg text-white">PRISM<span className="text-[var(--color-teal)]">PEPTIDES</span></span>
            </div>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">
              Research-grade peptides and bioregulators for qualified laboratory researchers. HPLC + MS verified. COA with every order.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-subtle)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] inline-block" />
              USA Lyophilized · ISO Facility
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-subtle)] mb-4">Catalog</h4>
            <ul className="space-y-2.5">
              {[["All Products", "/shop"], ["Peptides", "/shop?cat=peptides"], ["Bioregulators", "/shop?cat=bioregulators"], ["Neuroactives", "/shop?cat=neuroactives"], ["Modulators", "/shop?cat=modulators"], ["Blends", "/shop?cat=blends"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-subtle)] mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[["Why Prism", "/about"], ["COA Library", "/coa-library"], ["Research Blog", "/blog"], ["FAQ", "/faq"], ["Contact", "/faq"]].map(([label, href]) => (
                <li key={label}><Link href={href} className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-subtle)] mb-4">Standards</h4>
            <ul className="space-y-3">
              {[
                ["≥98% purity guaranteed", "🔬"],
                ["HPLC + Mass Spec verified", "📊"],
                ["Independent 3rd-party labs", "🏛️"],
                ["COA with every order", "📄"],
                ["USA lyophilized", "🇺🇸"],
                ["HSA / FSA eligible", "💳"],
              ].map(([label, icon]) => (
                <li key={label} className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
                  <span className="text-base">{icon}</span>{label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-subtle)] leading-relaxed mb-4">
            <strong className="text-[var(--color-muted)]">Research Use Only Disclaimer:</strong> All products sold by Prism Peptides are intended exclusively for in vitro laboratory research by qualified researchers. They are NOT dietary supplements, drugs, or approved by the FDA or any regulatory body for human or veterinary use. They are NOT intended for human consumption. By purchasing you confirm you are a qualified researcher and accept full legal responsibility for appropriate use in compliance with all applicable laws.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-xs text-[var(--color-subtle)]">© 2026 Prism Peptides. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {["Privacy Policy", "Terms of Service", "Shipping Policy", "Refund Policy"].map((t) => (
                <Link key={t} href="#" className="text-xs text-[var(--color-subtle)] hover:text-[var(--color-muted)] transition-colors">{t}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
