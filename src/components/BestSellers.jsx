import { BEST_SELLERS } from "../data/mockData";
import ProductCard from "./ProductCard";

export default function BestSellers({
  onAddToCart,
  onSelectProduct,
  onViewAll,
  wishlistIds = [],
  onToggleWishlist,
}) {
  return (
    <section className="bg-[#FAF8F5] py-12 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-6 md:mb-8">
          <div>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#7A746B] block mb-1">
              Signature Icons
            </span>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#262523]">
              Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onViewAll && onViewAll()}
            className="text-[11px] sm:text-xs uppercase tracking-widest text-[#262523] border-b border-[#262523] pb-0.5 hover:opacity-70 transition cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {BEST_SELLERS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}