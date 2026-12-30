import { useState } from "react";

function getProductSizes(item) {
  return item.sizes?.length
    ? item.sizes
    : [
        {
          label: "30ml",
          price: item.price || "₹4,500",
          priceValue: item.priceValue || 4500,
        },
        { label: "50ml", price: "₹6,500", priceValue: 6500 },
      ];
}

export default function WishlistPage({
  wishlistItems = [],
  onRemoveFromWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigateShop,
}) {
  // Track selected size per product id
  const [selectedSizes, setSelectedSizes] = useState({});

  const getSelectedSize = (item) => {
    const sizes = getProductSizes(item);
    return selectedSizes[item.id] || sizes[0];
  };

  const handleSizeChange = (itemId, sizeOption) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: sizeOption }));
  };

  const handleMoveToBag = (item) => {
    const sizeOption = getSelectedSize(item);
    onAddToCart?.(
      {
        ...item,
        selectedSize: sizeOption.label,
        price: sizeOption.price,
        priceValue: sizeOption.priceValue,
      },
      true
    );
    // Automatically remove from wishlist once moved
    onRemoveFromWishlist?.(item.id);
  };

  return (
    <main className="bg-[#FAF8F5] min-h-[75vh] py-10 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="border-b border-[#EAE5DF] pb-5 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B8934A] font-medium mb-1">
              Curated Favorites
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#262523]">
              Your Wishlist ({wishlistItems.length})
            </h1>
          </div>
          {wishlistItems.length > 0 && (
            <button
              type="button"
              onClick={onNavigateShop}
              className="text-[11px] uppercase tracking-widest text-[#5C5852] hover:text-[#262523] underline cursor-pointer"
            >
              Continue Shopping
            </button>
          )}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#EAE5DF] p-8">
            <p className="font-serif text-xl text-[#262523] mb-2">
              Your wishlist is currently empty
            </p>
            <p className="text-xs text-[#6E685F] mb-6">
              Save your favorite CELESTE rituals to revisit anytime.
            </p>
            <button
              type="button"
              onClick={onNavigateShop}
              className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-8 py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlistItems.map((item) => {
              const sizes = getProductSizes(item);
              const activeSize = getSelectedSize(item);

              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#EAE5DF] flex flex-col"
                >
                  <div
                    onClick={() => onSelectProduct?.(item)}
                    className="aspect-square bg-[#EFECE6] overflow-hidden cursor-pointer relative group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromWishlist?.(item.id);
                      }}
                      aria-label="Remove from wishlist"
                      className="absolute top-3 right-3 w-7 h-7 bg-white/90 hover:bg-white text-[#5C5852] hover:text-rose-600 flex items-center justify-center text-xs transition cursor-pointer border border-[#EAE5DF]"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(item)}
                      className="text-left text-xs font-medium text-[#262523] hover:text-[#B8934A] transition truncate cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-xs font-semibold text-[#262523] mt-1 mb-3">
                      {activeSize.price}
                    </p>

                    {/* Size Quick Picker */}
                    <div className="mb-3">
                      <span className="block text-[9px] uppercase tracking-widest text-[#7A746B] mb-1.5">
                        Select Size
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {sizes.map((sizeOpt) => {
                          const isSelected = activeSize.label === sizeOpt.label;
                          return (
                            <button
                              key={sizeOpt.label}
                              type="button"
                              onClick={() => handleSizeChange(item.id, sizeOpt)}
                              className={`px-2.5 py-1 text-[10px] border transition cursor-pointer ${
                                isSelected
                                  ? "border-[#262523] bg-[#262523] text-white"
                                  : "border-[#EAE5DF] bg-[#FAF8F5] text-[#5C5852] hover:border-[#262523]"
                              }`}
                            >
                              {sizeOpt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMoveToBag(item)}
                      className="mt-auto w-full bg-[#262523] text-white text-[10px] uppercase tracking-widest py-2.5 hover:bg-[#3D3B38] transition cursor-pointer"
                    >
                      Move to Bag
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}