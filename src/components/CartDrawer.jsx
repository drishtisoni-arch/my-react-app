import { useEffect } from "react";

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onNavigateCheckout,
  onNavigateCart,
  onNavigateShop,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.priceValue || 4500) * item.quantity,
    0
  );
  const freeShippingThreshold = 4000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-[#FAF8F5] text-[#262523] h-full flex flex-col shadow-2xl border-l border-[#EAE5DF]"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#EAE5DF] flex items-center justify-between bg-white">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8934A] font-medium">
              Your Rituals
            </p>
            <h2 className="font-serif text-lg sm:text-xl text-[#262523]">
              Shopping Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 text-[#7A746B] hover:text-[#262523] transition cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {cartItems.length > 0 && (
          <div className="px-5 sm:px-6 py-3 bg-[#F3EFEA] border-b border-[#EAE5DF]">
            <p className="text-[11px] text-[#5C5852] mb-1.5">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-[#262523]">
                  You have unlocked complimentary express shipping.
                </span>
              ) : (
                <>
                  Add{" "}
                  <span className="font-semibold text-[#262523]">
                    ₹{remainingForFreeShipping.toLocaleString("en-IN")}
                  </span>{" "}
                  more for complimentary shipping
                </>
              )}
            </p>
            <div className="w-full h-1 bg-[#E2DDD5] overflow-hidden">
              <div
                className="h-full bg-[#B8934A] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Body / Cart Items List */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <svg
                className="w-10 h-10 text-[#C5BEB4] mb-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <p className="font-serif text-lg text-[#262523] mb-1">
                Your bag is empty
              </p>
              <p className="text-xs text-[#7A746B] max-w-xs mb-6 leading-relaxed">
                Explore our consciously crafted skincare and botanical essentials to begin your ritual.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  onNavigateShop?.();
                }}
                className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-7 py-3 hover:bg-[#3D3B38] transition cursor-pointer"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemKey = `${item.id}-${item.selectedSize || "default"}`;
              const lineTotal = (item.priceValue || 4500) * item.quantity;

              return (
                <div
                  key={itemKey}
                  className="flex gap-3.5 bg-white p-3 border border-[#EAE5DF]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-[#F5F2ED] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-sm text-[#262523] leading-snug line-clamp-1">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem?.(itemKey)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[11px] text-[#9A948C] hover:text-rose-600 transition cursor-pointer shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-[11px] text-[#7A746B] mt-0.5">
                        Size: {item.selectedSize || "Standard"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#EAE5DF] bg-[#FAF8F5]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity?.(itemKey, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-xs text-[#5C5852] hover:text-[#262523] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-medium text-[#262523]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity?.(itemKey, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-xs text-[#5C5852] hover:text-[#262523] cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-medium text-[#262523]">
                        ₹{lineTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-5 sm:px-6 py-4 sm:py-5 border-t border-[#EAE5DF] bg-white space-y-3">
            <div className="flex items-center justify-between text-xs text-[#7A746B]">
              <span>Shipping</span>
              <span>
                {remainingForFreeShipping === 0
                  ? "Complimentary"
                  : "Calculated at checkout"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium text-[#262523]">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  onNavigateCart?.();
                }}
                className="border border-[#262523] text-[#262523] text-[10px] sm:text-[11px] uppercase tracking-widest py-3 hover:bg-[#FAF8F5] transition cursor-pointer"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  onNavigateCheckout?.();
                }}
                className="bg-[#262523] text-white text-[10px] sm:text-[11px] uppercase tracking-widest py-3 hover:bg-[#3D3B38] transition cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}