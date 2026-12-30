import { useState, useMemo, useEffect } from "react";
import { ALL_PRODUCTS } from "../data/mockData";
import ShopSidebar from "./ShopSidebar";
import ProductCard from "./ProductCard";

export default function ShopPage({
  initialCategory = "All",
  onAddToCart,
  onNavigateHome,
  onSelectProduct,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory && initialCategory !== "All" ? [initialCategory] : []
  );
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [minRating, setMinRating] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    if (!initialCategory || initialCategory === "All") {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([initialCategory]);
    }
  }, [initialCategory]);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const togglePrice = (priceId) => {
    setSelectedPrices((prev) =>
      prev.includes(priceId)
        ? prev.filter((p) => p !== priceId)
        : [...prev, priceId]
    );
  };

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      if (selectedPrices.length > 0) {
        const matchesPrice = selectedPrices.some((range) => {
          if (range === "under-3000") return product.priceValue < 3000;
          if (range === "3000-4500")
            return product.priceValue >= 3000 && product.priceValue <= 4500;
          if (range === "over-4500") return product.priceValue > 4500;
          return true;
        });
        if (!matchesPrice) return false;
      }

      if (minRating && product.rating < minRating) {
        return false;
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(q);
        const matchSub = product.subtitle.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        if (!matchName && !matchSub && !matchCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.priceValue - b.priceValue;
      if (sortBy === "price-desc") return b.priceValue - a.priceValue;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategories, selectedPrices, minRating, searchQuery, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Page Header / Breadcrumb */}
      <div className="border-b border-[#EAE5DF] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <nav className="text-[11px] text-[#7A746B] mb-2 flex items-center space-x-1.5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#262523] transition cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#262523] font-medium">Shop All</span>
          </nav>
          <h1 className="font-serif text-3xl md:text-4xl text-[#262523]">
            Shop All Products
          </h1>
        </div>
      </div>

      {/* Main Content: Sidebar + Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">
        <ShopSidebar
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          selectedPrices={selectedPrices}
          onTogglePrice={togglePrice}
          minRating={minRating}
          onSelectRating={setMinRating}
        />

        <div className="flex-1">
          {/* Top Search & Sort Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:w-72">
              <svg
                className="w-3.5 h-3.5 text-[#9A948C] absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-white border border-[#EAE5DF] pl-9 pr-4 py-2 text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none focus:border-[#262523]"
              />
            </div>

            <div className="flex items-center space-x-2 self-end sm:self-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-white border border-[#EAE5DF] px-3.5 py-2 text-xs text-[#262523] focus:outline-none focus:border-[#262523] cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* 4-Column Product Grid */}
          {displayedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedProducts.map((product) => (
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
          ) : (
            <div className="bg-white border border-[#EAE5DF] p-12 text-center">
              <p className="font-serif text-lg text-[#262523] mb-2">
                No products match your selection
              </p>
              <p className="text-xs text-[#7A746B] mb-4">
                Try clearing a filter or searching for another formula.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedPrices([]);
                  setMinRating(null);
                  setSearchQuery("");
                }}
                className="border border-[#262523] text-[#262523] text-[11px] uppercase tracking-widest px-6 py-2.5 hover:bg-[#262523] hover:text-white transition cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Load More Button */}
          {visibleCount < filteredProducts.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 4)}
                className="border border-[#262523] bg-white text-[#262523] text-[11px] uppercase tracking-widest px-8 py-3 hover:bg-[#262523] hover:text-white transition cursor-pointer"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}