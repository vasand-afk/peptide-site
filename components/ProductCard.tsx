import { Product } from "@/lib/products";

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  New: "bg-[var(--color-teal)]/15 text-[var(--color-teal)] border-[var(--color-teal)]/30",
  Popular: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  Sale: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function ProductCard({ product }: { product: Product }) {
  const basePrice = product.sizes[0].price;

  return (
    <div className="group relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-teal)]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,195,0.08)] flex flex-col">
      {/* Purity stripe */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[var(--color-teal)]/0 via-[var(--color-teal)]/60 to-[var(--color-teal)]/0 opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Header */}
      <div className="p-5 border-b border-[var(--color-border)] bg-[var(--color-surface-2)]">
        <div className="flex items-start justify-between mb-3">
          <span className="text-3xl">{product.emoji}</span>
          <div className="flex flex-col items-end gap-1.5">
            {product.badge && (
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${badgeColors[product.badge]}`}>
                {product.badge}
              </span>
            )}
            <span className="text-[10px] font-bold text-[var(--color-teal)] bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/20 px-2 py-0.5 rounded-full">
              {product.purity} Purity
            </span>
          </div>
        </div>
        <h3 className="font-bold text-white text-base leading-tight mb-1 group-hover:text-[var(--color-teal)] transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-[var(--color-subtle)] capitalize">{product.category}</p>
      </div>

      {/* Body */}
      <div className="p-5 flex-1">
        <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>
        <p className="text-xs text-[var(--color-subtle)] leading-relaxed line-clamp-1 mb-4">
          <span className="text-[var(--color-subtle)] font-semibold">Mechanism:</span> {product.mechanism}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-subtle)] px-2 py-0.5 rounded-full capitalize">
              {tag}
            </span>
          ))}
        </div>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1.5">
          {product.sizes.map((s) => (
            <span key={s.label} className="text-[11px] font-semibold text-[var(--color-muted)] border border-[var(--color-border)] px-2.5 py-1 rounded-lg hover:border-[var(--color-teal)]/50 hover:text-white cursor-pointer transition-colors">
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 pt-0 flex items-center justify-between">
        <div>
          <p className="text-xs text-[var(--color-subtle)]">From</p>
          <p className="text-xl font-black text-white">${basePrice}</p>
        </div>
        <button className="px-4 py-2 rounded-full bg-[var(--color-teal)] text-black text-sm font-bold hover:brightness-110 active:scale-95 transition-all">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
