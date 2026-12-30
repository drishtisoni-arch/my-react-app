export default function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
  isWishlisted = false,
  onToggleWishlist,
}) {
  if (!product) return null;

  return (
    <div className="bg-white p-3 sm:p-4 flex flex-col justify-between border border-[#EAE5DF]/60 group">
      <div>
        <div
          onClick={() => onSelectProduct && onSelectProduct(product)}
          className="relative aspect-square bg-[#F5F2ED] overflow-hidden mb-3 sm:mb-4 cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist?.(product);
            }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 p-1.5 sm:p-2 rounded-full transition cursor-pointer ${
              isWishlisted
                ? "text-rose-600"
                : "text-[#262523] hover:text-rose-600"
            }`}
          >
            <svg
              className="w-3 h-3 sm:w-3.5 sm:h-3.5"
              fill={isWishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center space-x-0.5 sm:space-x-1 text-amber-500 text-xs mb-1">
          {[...Array(5)].map((_, idx) => (
            <svg
              key={idx}
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current"
              viewBox="0 0 24 24"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
          <span className="text-[#7A746B] text-[10px] sm:text-[11px] ml-1">
            ({product.reviews})
          </span>
        </div>

        <h3
          onClick={() => onSelectProduct && onSelectProduct(product)}
          className="font-medium text-xs sm:text-sm text-[#262523] cursor-pointer hover:underline line-clamp-1"
        >
          {product.name}
        </h3>
        <p className="text-[11px] sm:text-xs text-[#7A746B] mt-0.5 line-clamp-1">
          {product.subtitle}
        </p>
        <p className="text-xs sm:text-sm font-medium text-[#262523] mt-1.5 sm:mt-2 mb-3 sm:mb-4">
          {product.price}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onAddToCart && onAddToCart(product)}
        className="w-full bg-[#262523] text-white text-[10px] sm:text-[11px] uppercase tracking-widest py-2 sm:py-2.5 hover:bg-[#3D3B38] transition cursor-pointer"
      >
        Add to Bag
      </button>
    </div>
  );
}