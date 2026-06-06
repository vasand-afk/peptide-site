"use client";
import Link from "next/link";
import { useState } from "react";
import { categories } from "@/lib/products";

export default function Navbar() {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-void)]/90 backdrop-blur-xl">
      {/* Top announcement bar */}
      <div className="bg-[var(--color-teal)]/10 border-b border-[var(--color-teal)]/20 px-4 py-2 text-center">
        <p className="text-xs text-[var(--color-teal)] font-medium tracking-wide">
          ≥98% purity guaranteed · HPLC + MS verified every batch · COA included with every order
        </p>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-teal)] to-[var(--color-violet)] flex items-center justify-center text-sm font-black text-black">
            P
          </div>
          <span className="font-black text-lg tracking-tight text-white">
            PRISM<span className="text-[var(--color-teal)]">PEPTIDES</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {/* Shop dropdown */}
          <div className="relative" onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
            <button className="flex items-center gap-1 text-sm font-semibold text-[var(--color-muted)] hover:text-white transition-colors">
              Shop
              <svg className={`w-3.5 h-3.5 transition-transform ${shopOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {shopOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-2">
                  <Link href="/shop" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--color-surface-2)] transition-colors group">
                    <span className="text-xl">🔬</span>
                    <div>
                      <p className="text-sm font-bold text-white group-hover:text-[var(--color-teal)] transition-colors">All Products</p>
                      <p className="text-xs text-[var(--color-subtle)]">Browse full catalog</p>
                    </div>
                  </Link>
                  {categories.map((c) => (
                    <Link key={c.id} href={`/shop?cat=${c.id}`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--color-surface-2)] transition-colors group">
                      <span className="text-xl">{c.emoji}</span>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-[var(--color-teal)] transition-colors">{c.label}</p>
                        <p className="text-xs text-[var(--color-subtle)] line-clamp-1">{c.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/about" className="text-sm font-semibold text-[var(--color-muted)] hover:text-white transition-colors">Why Us</Link>
          <Link href="/coa-library" className="text-sm font-semibold text-[var(--color-muted)] hover:text-white transition-colors">COA Library</Link>
          <Link href="/blog" className="text-sm font-semibold text-[var(--color-muted)] hover:text-white transition-colors">Research</Link>
          <Link href="/faq" className="text-sm font-semibold text-[var(--color-muted)] hover:text-white transition-colors">FAQ</Link>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link href="/shop" className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-teal)] text-black text-sm font-bold hover:brightness-110 transition-all">
            Shop Now
          </Link>
          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-[var(--color-muted)]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 space-y-1">
          <Link href="/shop" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-semibold text-white hover:bg-[var(--color-surface-2)]">All Products</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/shop?cat=${c.id}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[var(--color-muted)] hover:text-white hover:bg-[var(--color-surface-2)]">
              <span>{c.emoji}</span>{c.label}
            </Link>
          ))}
          <div className="border-t border-[var(--color-border)] pt-3 mt-3 space-y-1">
            {[["Why Us", "/about"], ["COA Library", "/coa-library"], ["Research", "/blog"], ["FAQ", "/faq"]].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-semibold text-[var(--color-muted)] hover:text-white hover:bg-[var(--color-surface-2)]">{label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
