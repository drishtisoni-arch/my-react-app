import { useState, useEffect } from "react";
import { COUPONS, calculateCouponDiscount } from "../utils/coupons";

export default function CartPage({
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onNavigateShop,
  onNavigateCheckout,
}) {
  const formatPrice = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  // Calculate total item count and subtotal
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.priceValue || 0) * item.quantity,
    0
  );

  // Coupon state (synced with CheckoutPage via localStorage)
  const [couponInput, setCouponInput] = useState(
    () => localStorage.getItem("celeste_active_coupon") || ""
  );
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  // Re-validate active coupon whenever subtotal changes
  useEffect(() => {
    const savedCode = localStorage.getItem("celeste_active_coupon");
    if (!savedCode || subtotal === 0) {
      setAppliedCoupon(null);
      return;
    }
    const res = calculateCouponDiscount(savedCode, subtotal);
    if (res.valid) {
      setAppliedCoupon({
        code: res.coupon.code,
        title: res.coupon.title,
        discount: res.discount,
      });
    } else {
      setAppliedCoupon(null);
    }
  }, [subtotal]);

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply ?? couponInput).trim().toUpperCase();
    const result = calculateCouponDiscount(code, subtotal);
    if (!result.valid) {
      setAppliedCoupon(null);
      setCouponError(result.error);
      return;
    }
    setAppliedCoupon({
      code: result.coupon.code,
      title: result.coupon.title,
      discount: result.discount,
    });
    setCouponInput(result.coupon.code);
    setCouponError("");
    localStorage.setItem("celeste_active_coupon", result.coupon.code);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
    localStorage.removeItem("celeste_active_coupon");
  };

  const discountAmount = appliedCoupon?.discount || 0;
  const freeShippingThreshold = 4000;
  const qualifiesForFreeShipping =
    subtotal >= freeShippingThreshold || subtotal === 0;
  const shippingCost = qualifiesForFreeShipping ? 0 : 250;
  const orderTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10 md:py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Page Heading */}
        <div className="mb-8 md:mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-[#262523] mb-2">
            Your Bag
          </h1>
          <p className="text-xs text-[#7A746B]">
            {totalCount === 0
              ? "Your shopping bag is currently empty."
              : `You have ${totalCount} ${
                  totalCount === 1 ? "item" : "items"
                } in your bag.${
                  qualifiesForFreeShipping
                    ? " Free shipping has been applied."
                    : ` Add ${formatPrice(
                        freeShippingThreshold - subtotal
                      )} more for complimentary shipping.`
                }`}
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white border border-[#EAE5DF] p-10 sm:p-14 text-center max-w-xl mx-auto">
            <p className="font-serif text-xl text-[#262523] mb-2">
              Your bag is empty
            </p>
            <p className="text-xs text-[#7A746B] mb-6">
              Explore our curated collection of luxury skincare, makeup, and
              botanical formulations.
            </p>
            <button
              type="button"
              onClick={onNavigateShop}
              className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-8 py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
            {/* Left Column (2/3 width): Cart Items + Guarantee Box */}
            <div className="lg:col-span-2">
              <div className="divide-y divide-[#EAE5DF] border-t border-b border-[#EAE5DF]">
                {cartItems.map((item) => {
                  const itemKey = `${item.id}-${item.selectedSize || "default"}`;
                  const unitPrice = item.priceValue || 0;
                  const lineTotal = unitPrice * item.quantity;

                  return (
                    <div
                      key={itemKey}
                      className="py-6 flex gap-4 sm:gap-5 items-start"
                    >
                      {/* Product Thumbnail */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#EFECE6] shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details + Controls */}
                      <div className="flex-1 flex flex-col justify-between min-h-[80px] sm:min-h-[96px] min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-sm font-medium text-[#262523] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#7A746B] mt-0.5 truncate">
                              {item.subtitle}
                            </p>
                            {item.selectedSize && (
                              <p className="text-[11px] text-[#9A948C] mt-1">
                                Size: {item.selectedSize}
                              </p>
                            )}
                          </div>

                          {/* Remove (×) Icon */}
                          <button
                            type="button"
                            onClick={() => onRemoveItem(itemKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#9A948C] hover:text-[#262523] transition p-1 cursor-pointer shrink-0"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <circle cx="12" cy="12" r="10" />
                              <path d="m15 9-6 6" />
                              <path d="m9 9 6 6" />
                            </svg>
                          </button>
                        </div>

                        {/* Bottom Row: Quantity Stepper & Price */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                          <div className="flex items-center border border-[#EAE5DF] bg-white h-8">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(itemKey, item.quantity - 1)
                              }
                              className="px-2.5 h-full text-xs text-[#5C5852] hover:text-[#262523] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="px-2.5 text-xs font-medium text-[#262523]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(itemKey, item.quantity + 1)
                              }
                              className="px-2.5 h-full text-xs text-[#5C5852] hover:text-[#262523] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right">
                            {item.quantity > 1 && (
                              <span className="text-[11px] text-[#9A948C] mr-2.5">
                                {formatPrice(unitPrice)} each
                              </span>
                            )}
                            <span className="text-sm font-medium text-[#262523]">
                              {formatPrice(lineTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CELESTE Conscious Quality Guarantee Banner */}
              <div className="mt-8 bg-[#EFECE6]/70 border border-[#EAE5DF] p-5 flex items-start gap-3.5">
                <svg
                  className="w-4 h-4 text-[#5C5852] shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <div>
                  <h4 className="text-xs font-medium text-[#262523]">
                    CELESTE Conscious Quality Guarantee
                  </h4>
                  <p className="text-[11px] text-[#7A746B] mt-1 leading-relaxed">
                    All formulated products are certified cruelty-free,
                    dermatologically validated, and secured in luxury recyclable
                    glass vessels.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (1/3 width): Order Summary Card */}
            <div className="bg-white border border-[#EAE5DF] p-5 sm:p-7">
              <h2 className="font-serif text-xl text-[#262523] mb-5">
                Order Summary
              </h2>

              {/* Apply Coupon Section */}
              <div className="border-t border-b border-[#EAE5DF] py-4 mb-5">
                <p className="text-[10px] uppercase tracking-widest text-[#7A746B] font-semibold mb-2">
                  Apply Coupon
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value.toUpperCase());
                      if (couponError) setCouponError("");
                    }}
                    placeholder="CELESTE10"
                    className="flex-1 min-w-0 bg-[#FAF8F5] border border-[#EAE5DF] px-3 py-2 text-xs font-mono text-[#262523] focus:outline-none focus:border-[#262523]"
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="border border-rose-500 text-rose-600 hover:bg-rose-600 hover:text-white text-[10px] uppercase tracking-widest px-3 py-2 transition cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon()}
                      className="bg-[#262523] text-white hover:bg-[#3D3B38] text-[10px] uppercase tracking-widest px-4 py-2 transition cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {couponError && (
                  <p className="text-[11px] text-rose-600 mt-1.5">
                    {couponError}
                  </p>
                )}
                {appliedCoupon && (
                  <p className="text-[11px] text-emerald-700 mt-1.5 font-medium">
                    {appliedCoupon.code} applied — you saved{" "}
                    {formatPrice(appliedCoupon.discount)}!
                  </p>
                )}

                {/* Quick-pick available coupons */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {COUPONS.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleApplyCoupon(c.code)}
                      className="text-[10px] font-mono border border-dashed border-[#B8934A] px-2 py-0.5 text-[#8A6A2B] hover:bg-[#B8934A] hover:text-white transition cursor-pointer"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 text-xs pb-5 border-b border-[#EAE5DF]">
                <div className="flex justify-between text-[#5C5852]">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#262523]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>- {formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C5852]">
                  <span>Delivery Estimate</span>
                  <span className="text-emerald-700 font-medium">
                    {qualifiesForFreeShipping
                      ? "Free (Over ₹4,000)"
                      : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between py-5">
                <span className="text-sm font-medium text-[#262523]">
                  Order Total
                </span>
                <span className="text-base font-semibold text-[#262523]">
                  {formatPrice(orderTotal)}
                </span>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={onNavigateCheckout}
                  className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <button
                  type="button"
                  onClick={onNavigateShop}
                  className="w-full border border-[#EAE5DF] bg-white text-[#262523] text-[11px] uppercase tracking-widest py-3.5 hover:border-[#262523] transition cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>

              <p className="text-[10px] text-[#9A948C] text-center mt-4 flex items-center justify-center gap-1.5">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Secure Payments via Card, UPI or Bank Transfer</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}