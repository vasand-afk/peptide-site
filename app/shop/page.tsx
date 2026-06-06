"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories, Category } from "@/lib/products";
import { Suspense } from "react";

function ShopContent() {
  const searchParams = useSearchParams();
  const initCat = (searchParams.get("cat") as Category) || "all";

  const [activeCat, setActiveCat] = useState<Category | "all">(initCat);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"default" | "price-asc" | "price-desc" | "name">("default");

  const filtered = useMemo(() => {
    let list = activeCat === "all" ? products : products.filter((p) => p.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)) || p.description.toLowerCase().includes(q));
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCat, search, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-teal)] mb-2">Full Catalog</p>
        <h1 className="text-4xl font-black text-white mb-4">Research Compounds</h1>
        <p className="text-[var(--color-muted)] text-lg max-w-2xl">
          HPLC + MS verified. COA included. Every compound, every batch.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCat("all")}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCat === "all" ? "bg-[var(--color-teal)] text-black" : "border border-[var(--color-border)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-teal)]/40"}`}
        >
          All ({products.length})
        </button>
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${activeCat === c.id ? "bg-[var(--color-teal)] text-black" : "border border-[var(--color-border)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-teal)]/40"}`}
            >
              <span>{c.emoji}</span> {c.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="relative flex-1">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-subtle)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search compounds, tags, mechanisms..."
            className="w-full pl-10 pr-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-sm text-white placeholder:text-[var(--color-subtle)] focus:outline-none focus:border-[var(--color-teal)]/50 transition-colors"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-sm text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-teal)]/50 transition-colors cursor-pointer"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name: A–Z</option>
        </select>
      </div>

      {/* Results */}
      <p className="text-xs text-[var(--color-subtle)] uppercase tracking-widest mb-6">{filtered.length} compound{filtered.length !== 1 ? "s" : ""}</p>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-5xl mb-4">🔬</p>
          <p className="text-xl font-bold text-white mb-2">No compounds found</p>
          <p className="text-[var(--color-muted)]">Try a different search term or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[var(--color-muted)]">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
