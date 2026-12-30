import { NEW_ARRIVALS } from "../data/mockData";
import ProductCard from "./ProductCard";

export default function NewArrivals({
  onAddToCart,
  onSelectProduct,
  onViewAll,
  wishlistIds = [],
  onToggleWishlist,
}) {
  return (
    <section className="bg-[#F3EFEA] py-12 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-6 md:mb-8">
          <div>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#7A746B] block mb-1">
              Just Landed
            </span>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#262523]">
              New Arrivals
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
          {NEW_ARRIVALS.map((product) => (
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