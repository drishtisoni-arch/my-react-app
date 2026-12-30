import { useState, useEffect, useRef } from "react";
import { ALL_PRODUCTS } from "../data/mockData";

const TRENDING_SEARCHES = [
  "Skincare",
  "Vitamin C Serum",
  "Lip Care",
  "Sunscreen",
  "Makeup",
  "Hair Care",
  "Bath & Bodycare",
];

export default function SearchOverlay({
  isOpen,
  onClose,
  onSelectProduct,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Filter live when typing, otherwise show first 4 Best Sellers
  const displayedProducts = trimmed
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name?.toLowerCase().includes(trimmed) ||
          p.category?.toLowerCase().includes(trimmed) ||
          p.subtitle?.toLowerCase().includes(trimmed)
      )
    : ALL_PRODUCTS.filter((p) =>
        p.badge?.toLowerCase().includes("best")
      ).slice(0, 4);

  const fallbackProducts =
    !trimmed && displayedProducts.length === 0
      ? ALL_PRODUCTS.slice(0, 4)
      : displayedProducts;

  const handleProductClick = (product) => {
    onSelectProduct?.(product);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex flex-col"
      onClick={onClose}
    >
      {/* Top White Search Panel */}
      <div
        className="w-full bg-[#FAF8F5] border-b border-[#EAE5DC] shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10">
          {/* Top Row: Centered Pill Search Bar + Close Button */}
          <div className="relative flex items-center justify-center mb-10">
            <div className="w-full max-w-xl relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for?"
                aria-label="Search CELESTE products"
                className="w-full bg-white border border-[#262523]/70 rounded-full py-3 pl-6 pr-14 text-sm text-[#262523] placeholder-[#9E9890] focus:outline-none focus:border-[#B8934A] transition"
              />
              <button
                type="button"
                aria-label="Search"
                className="absolute right-1.5 w-9 h-9 rounded-full bg-[#262523] hover:bg-[#3A3835] text-white flex items-center justify-center transition cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="ml-4 md:absolute md:right-0 text-[#262523] hover:text-[#B8934A] text-2xl leading-none font-light transition cursor-pointer"
            >
              ×
            </button>
          </div>

          {/* Content Grid: Vertical Trending Searches + Products Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Trending Searches (Vertical Order) */}
            <div className="lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#262523] font-semibold mb-4">
                Trending Searches
              </h3>
              <ul className="flex flex-col space-y-2.5">
                {TRENDING_SEARCHES.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => setQuery(term)}
                      className={`text-sm transition cursor-pointer text-left ${
                        query.toLowerCase() === term.toLowerCase()
                          ? "text-[#B8934A] font-medium"
                          : "text-[#6E685F] hover:text-[#262523]"
                      }`}
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-4 text-[11px] uppercase tracking-widest text-[#B8934A] underline cursor-pointer"
                >
                  Clear Search
                </button>
              )}
            </div>

            {/* Right Column: Best Sellers / Search Results */}
            <div className="lg:col-span-9">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#262523] font-semibold">
                  {trimmed
                    ? `Results for "${query}" (${fallbackProducts.length})`
                    : "Best Sellers"}
                </h3>
              </div>

              {fallbackProducts.length === 0 ? (
                <div className="py-12 text-center bg-white border border-[#EAE5DC]">
                  <p className="text-sm text-[#6E685F]">
                    No products matched &ldquo;{query}&rdquo;. Try another keyword or pick a trending search.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
                  {fallbackProducts.slice(0, 8).map((product) => {
                    const isWishlisted = wishlistIds.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        className="group bg-white border border-[#EAE5DC] overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[3/4] bg-[#F4EFE8] overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            onClick={() => handleProductClick(product)}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500 cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist?.(product);
                            }}
                            aria-label="Toggle wishlist"
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs transition cursor-pointer"
                          >
                            <svg
                              className={`w-4 h-4 ${
                                isWishlisted
                                  ? "fill-[#B8934A] text-[#B8934A]"
                                  : "text-[#262523]"
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.6}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                              />
                            </svg>
                          </button>
                        </div>

                        <div
                          onClick={() => handleProductClick(product)}
                          className="p-3 cursor-pointer flex-1 flex flex-col justify-between"
                        >
                          <p className="text-xs font-medium text-[#262523] line-clamp-2 group-hover:text-[#B8934A] transition">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#6E685F] mt-1.5">
                            {product.price}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}