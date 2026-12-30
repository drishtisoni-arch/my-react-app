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

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems = [],
  onRemoveFromWishlist,
  onMoveToBag,
  onSelectProduct,
  onNavigateWishlist,
  onNavigateShop,
}) {
  const [selectedSizes, setSelectedSizes] = useState({});

  if (!isOpen) return null;

  const getSelectedSize = (item) => {
    const sizes = getProductSizes(item);
    return selectedSizes[item.id] || sizes[0];
  };

  const handleSizeChange = (itemId, sizeOption) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: sizeOption }));
  };

  const handleMove = (item) => {
    const sizeOption = getSelectedSize(item);
    onMoveToBag?.({
      ...item,
      selectedSize: sizeOption.label,
      price: sizeOption.price,
      priceValue: sizeOption.priceValue,
    });
    // Automatically remove from wishlist once moved
    onRemoveFromWishlist?.(item.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col border-l border-[#EAE5DF]">
        <div className="px-6 py-5 border-b border-[#EAE5DF] flex items-center justify-between bg-white">
          <div>
            <h2 className="font-serif text-xl text-[#262523]">
              Wishlist ({wishlistItems.length})
            </h2>
            <p className="text-[10px] uppercase tracking-widest text-[#7A746B]">
              Select size &amp; move to bag
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-widest text-[#7A746B] hover:text-[#262523] cursor-pointer"
          >
            Close ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-[#262523] mb-1">
                Your wishlist is empty
              </p>
              <p className="text-xs text-[#6E685F] mb-6">
                Tap the heart icon on any product to save it here.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateShop?.();
                }}
                className="bg-[#262523] text-white text-[10px] uppercase tracking-widest px-6 py-3 hover:bg-[#3D3B38] transition cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            wishlistItems.map((item) => {
              const sizes = getProductSizes(item);
              const activeSize = getSelectedSize(item);

              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#EAE5DF] p-3.5 flex gap-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => {
                      onClose();
                      onSelectProduct?.(item);
                    }}
                    className="w-20 h-24 object-cover bg-[#EFECE6] shrink-0 cursor-pointer"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p
                          onClick={() => {
                            onClose();
                            onSelectProduct?.(item);
                          }}
                          className="text-xs font-medium text-[#262523] truncate cursor-pointer hover:text-[#B8934A]"
                        >
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveFromWishlist?.(item.id)}
                          className="text-[11px] text-[#9A948C] hover:text-rose-600 cursor-pointer shrink-0"
                          aria-label="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#262523] mt-0.5">
                        {activeSize.price}
                      </p>

                      {/* Size Quick Selector */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {sizes.map((sizeOpt) => {
                          const isSelected = activeSize.label === sizeOpt.label;
                          return (
                            <button
                              key={sizeOpt.label}
                              type="button"
                              onClick={() => handleSizeChange(item.id, sizeOpt)}
                              className={`px-2 py-0.5 text-[10px] border transition cursor-pointer ${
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
                      onClick={() => handleMove(item)}
                      className="mt-3 w-full bg-[#262523] text-white text-[10px] uppercase tracking-widest py-2 hover:bg-[#3D3B38] transition cursor-pointer"
                    >
                      Move to Bag
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {wishlistItems.length > 0 && (
          <div className="p-5 border-t border-[#EAE5DF] bg-white">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateWishlist?.();
              }}
              className="w-full border border-[#262523] text-[#262523] hover:bg-[#262523] hover:text-white text-[10px] uppercase tracking-widest py-3 transition cursor-pointer"
            >
              View Full Wishlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}