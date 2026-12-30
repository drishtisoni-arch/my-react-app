import { useState, useEffect, useMemo } from "react";
import { ALL_PRODUCTS, PRODUCT_REVIEWS } from "../data/mockData";
import ProductCard from "./ProductCard";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function ProductDetailsPage({
  product,
  user = null,
  onAddToCart,
  onNavigateHome,
  onNavigateShop,
  onNavigateLogin,
  onSelectProduct,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const activeProduct = product || ALL_PRODUCTS[0];
  const images = activeProduct.gallery?.length
    ? activeProduct.gallery
    : [
        activeProduct.image,
        "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
      ];

  const sizes = activeProduct.sizes || [
    {
      label: "30ml",
      price: activeProduct.price,
      priceValue: activeProduct.priceValue || 4500,
    },
    { label: "50ml", price: "₹6,500", priceValue: 6500 },
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("ingredients");

  // Pincode Delivery Checker state
  const [pincode, setPincode] = useState("");
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [pincodeError, setPincodeError] = useState("");

  // Reviews & 5-star rating state
  const reviewsKey = `celeste_reviews_${activeProduct.id}`;
  const [userReviews, setUserReviews] = useState(() =>
    readStorage(reviewsKey, [])
  );
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const isWishlisted = wishlistIds.includes(activeProduct.id);

  // Reset product, review form, and pincode checker state when switching products
  useEffect(() => {
    setSelectedImage(images[0]);
    setSelectedSize(sizes[0]);
    setQuantity(1);
    setUserReviews(readStorage(reviewsKey, []));
    setShowReviewForm(false);
    setEditingReviewId(null);
    setRating(0);
    setHoverRating(0);
    setReviewTitle("");
    setReviewText("");
    setReviewError("");
    setPincode("");
    setDeliveryInfo(null);
    setPincodeError("");
  }, [activeProduct.id, reviewsKey]);

  // Persist user-submitted reviews to localStorage
  useEffect(() => {
    localStorage.setItem(reviewsKey, JSON.stringify(userReviews));
  }, [userReviews, reviewsKey]);

  // Pincode Delivery Checker handler
  const handleCheckPincode = (e) => {
    e.preventDefault();
    const clean = pincode.trim();

    if (!/^\d{6}$/.test(clean)) {
      setDeliveryInfo(null);
      setPincodeError("Please enter a valid 6-digit Indian pincode.");
      return;
    }

    setPincodeError("");

    // Ahmedabad (380/382) & major metros
    const fastPrefixes = [
      "380",
      "382",
      "400",
      "110",
      "560",
      "500",
      "600",
      "700",
      "411",
    ];
    const isFastZone = fastPrefixes.some((prefix) => clean.startsWith(prefix));
    const isAhmedabad = clean.startsWith("380") || clean.startsWith("382");

    // Demo COD rule: serviceable everywhere except test prefix "999"
    const codAvailable = !clean.startsWith("999");

    setDeliveryInfo({
      pincode: clean,
      eta: isFastZone ? "2–3 business days" : "4–6 business days",
      zoneLabel: isAhmedabad
        ? "Express studio dispatch from Ahmedabad"
        : isFastZone
        ? "Metro priority shipping"
        : "Standard pan-India shipping",
      codAvailable,
    });
  };

  // Combine newly submitted reviews with default mock reviews
  const allReviews = useMemo(
    () => [...userReviews, ...PRODUCT_REVIEWS],
    [userReviews]
  );

  const totalReviewCount = allReviews.length;
  const averageRating = useMemo(() => {
    if (totalReviewCount === 0) return activeProduct.rating || "0.0";
    const sum = allReviews.reduce(
      (acc, rev) => acc + (Number(rev.rating) || 0),
      0
    );
    return (sum / totalReviewCount).toFixed(1);
  }, [allReviews, totalReviewCount, activeProduct.rating]);

  // Verified Buyer Check: did the logged-in user purchase & receive this product?
  const isVerifiedBuyer = useMemo(() => {
    if (!user?.email) return false;
    const orders = readStorage(`celeste_orders_${user.email}`, []);
    return orders.some((order) => {
      const isDelivered = (order.status || "").toLowerCase() === "delivered";
      const hasProduct = order.items?.some(
        (item) => String(item.id) === String(activeProduct.id)
      );
      return isDelivered && hasProduct;
    });
  }, [user, activeProduct.id]);

  // Check if the logged-in user has already reviewed this product
  const existingUserReview = useMemo(() => {
    if (!user?.email) return null;
    return (
      userReviews.find(
        (r) => r.authorEmail?.toLowerCase() === user.email.toLowerCase()
      ) || null
    );
  }, [userReviews, user]);

  const hasAlreadyReviewed = Boolean(existingUserReview);

  const handleStartEditReview = (review) => {
    setEditingReviewId(review.id);
    setRating(review.rating || 0);
    setHoverRating(0);
    setReviewTitle(review.title || "");
    setReviewText(review.comment || "");
    setReviewError("");
    setShowReviewForm(true);

    setTimeout(() => {
      document
        .getElementById("review-form-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const handleDeleteReview = (reviewId) => {
    setUserReviews((prev) => prev.filter((r) => r.id !== reviewId));
    if (editingReviewId === reviewId) {
      setEditingReviewId(null);
      setShowReviewForm(false);
      setRating(0);
      setHoverRating(0);
      setReviewTitle("");
      setReviewText("");
      setReviewError("");
    }
    setReviewSuccess("Your review has been deleted.");
    setTimeout(() => setReviewSuccess(""), 3000);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (rating === 0) {
      setReviewError("Please select a star rating from 1 to 5.");
      return;
    }
    if (!reviewText.trim()) {
      setReviewError("Please write a short comment about this product.");
      return;
    }

    if (editingReviewId) {
      setUserReviews((prev) =>
        prev.map((r) =>
          r.id === editingReviewId
            ? {
                ...r,
                title: reviewTitle.trim() || "Verified Review",
                rating,
                comment: reviewText.trim(),
                date: `Edited ${new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}`,
              }
            : r
        )
      );
      setReviewSuccess("Your review has been updated.");
    } else {
      const newReview = {
        id: Date.now().toString(),
        title: reviewTitle.trim() || "Verified Review",
        rating,
        author: user?.name || "CELESTE Guest",
        authorEmail: user?.email || "",
        verified: isVerifiedBuyer,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        comment: reviewText.trim(),
      };
      setUserReviews((prev) => [newReview, ...prev]);
      setReviewSuccess("Thank you! Your verified review has been published.");
    }

    setEditingReviewId(null);
    setRating(0);
    setHoverRating(0);
    setReviewTitle("");
    setReviewText("");
    setReviewError("");
    setShowReviewForm(false);
    setTimeout(() => setReviewSuccess(""), 4000);
  };

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart({
        ...activeProduct,
        selectedSize: selectedSize.label,
        price: selectedSize.price,
        priceValue: selectedSize.priceValue,
      });
    }
  };

  const relatedProducts = ALL_PRODUCTS.filter(
    (item) => item.id !== activeProduct.id
  ).slice(0, 4);

  const toggleAccordion = (section) => {
    setOpenAccordion((prev) => (prev === section ? null : section));
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Desktop Breadcrumb */}
      <div className="hidden md:block max-w-7xl mx-auto px-6 pt-6 pb-4">
        <nav className="text-[11px] text-[#7A746B] flex items-center space-x-1.5">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#262523] transition cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={onNavigateShop}
            className="hover:text-[#262523] transition cursor-pointer"
          >
            Shop
          </button>
          <span>/</span>
          <span className="text-[#262523] font-medium">
            {activeProduct.name}
          </span>
        </nav>
      </div>

      {/* Main Two-Column Product Details Section */}
      <section className="max-w-7xl mx-auto md:px-6 pb-14 md:pb-20 md:pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start">
          {/* Left Column: Full-Bleed Image on Mobile + Compact Thumbnails */}
          <div>
            <div className="aspect-square bg-[#EFECE6] overflow-hidden mb-3 md:mb-4">
              <img
                src={selectedImage}
                alt={activeProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-4 md:px-0 flex md:grid md:grid-cols-4 gap-2.5 md:gap-3">
              {images.slice(0, 4).map((imgUrl, idx) => {
                const isSelected = selectedImage === imgUrl;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`w-16 h-16 md:w-auto md:h-auto aspect-square overflow-hidden bg-[#EFECE6] border transition cursor-pointer ${
                      isSelected
                        ? "border-[#262523] ring-1 ring-[#262523]"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${activeProduct.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Info, Size, Quantity, Add to Bag, Pincode Checker, Accordions */}
          <div className="px-4 md:px-0 lg:pl-6">
            {/* Dynamic Rating Row */}
            <div className="flex items-center space-x-2 text-xs mb-2 md:mb-3">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3 h-3 md:w-3.5 md:h-3.5 fill-current ${
                      i < Math.round(Number(averageRating))
                        ? "text-amber-500"
                        : "text-[#D6D2CC]"
                    }`}
                    viewBox="0 0 24 24"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <a
                href="#customer-reviews"
                className="text-[#5C5852] hover:text-[#262523] text-[11px] md:text-xs font-medium transition"
              >
                {averageRating} ({totalReviewCount}{" "}
                {totalReviewCount === 1 ? "review" : "reviews"})
              </a>
            </div>

            {/* Product Title & Price */}
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#262523] mb-1.5 md:mb-2">
              {activeProduct.name}
            </h1>
            <p className="text-base md:text-lg font-medium text-[#262523] mb-4 md:mb-5">
              {selectedSize.price}
            </p>

            {/* Description */}
            <p className="text-xs md:text-sm text-[#5C5852] leading-relaxed pb-5 md:pb-6 border-b border-[#EAE5DF]">
              {activeProduct.description ||
                "Formulated with rare botanical extracts and clinically proven actives to nourish your skin barrier and illuminate your everyday glow."}
            </p>

            {/* Size Selector */}
            <div className="py-5 md:py-6">
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#262523] mb-2.5 md:mb-3">
                Size
              </span>
              <div className="flex items-center space-x-2.5 md:space-x-3">
                {sizes.map((sizeOption) => {
                  const active = selectedSize.label === sizeOption.label;
                  return (
                    <button
                      key={sizeOption.label}
                      type="button"
                      onClick={() => setSelectedSize(sizeOption)}
                      className={`px-4 md:px-5 py-2 text-xs border transition cursor-pointer ${
                        active
                          ? "border-[#262523] bg-white text-[#262523] font-medium"
                          : "border-[#EAE5DF] bg-white text-[#7A746B] hover:border-[#262523]"
                      }`}
                    >
                      {sizeOption.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper + Add to Bag + Wishlist */}
            <div className="pb-6 md:pb-8 border-b border-[#EAE5DF] space-y-2.5">
              <div className="flex items-center gap-2.5 md:gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#EAE5DF] bg-white h-11">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 md:px-3.5 h-full text-sm text-[#5C5852] hover:text-[#262523] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-2.5 md:px-3 text-xs font-medium text-[#262523]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 md:px-3.5 h-full text-sm text-[#5C5852] hover:text-[#262523] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 bg-[#262523] text-white text-[11px] uppercase tracking-widest hover:bg-[#3D3B38] transition cursor-pointer"
                >
                  Add to Bag
                </button>

                {/* Desktop Square Wishlist Icon Button */}
                <button
                  type="button"
                  onClick={() => onToggleWishlist?.(activeProduct)}
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  className="hidden md:flex w-11 h-11 border border-[#EAE5DF] bg-white items-center justify-center hover:border-[#262523] transition cursor-pointer"
                >
                  <svg
                    className={`w-4 h-4 ${
                      isWishlisted
                        ? "fill-rose-600 text-rose-600"
                        : "text-[#262523]"
                    }`}
                    fill={isWishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </button>
              </div>

              {/* Mobile Full-Width "Add to Wishlist" Button */}
              <button
                type="button"
                onClick={() => onToggleWishlist?.(activeProduct)}
                className="md:hidden w-full h-10 border border-[#EAE5DF] bg-white text-[#262523] text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg
                  className={`w-3.5 h-3.5 ${
                    isWishlisted
                      ? "fill-rose-600 text-rose-600"
                      : "text-[#262523]"
                  }`}
                  fill={isWishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
                <span>
                  {isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}
                </span>
              </button>
            </div>

            {/* Pincode Delivery Checker */}
            <div className="py-5 border-b border-[#EAE5DF]">
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#262523] mb-2.5">
                Check Delivery &amp; COD
              </span>

              <form onSubmit={handleCheckPincode} className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, ""));
                    if (pincodeError) setPincodeError("");
                    if (deliveryInfo) setDeliveryInfo(null);
                  }}
                  placeholder="Enter 6-digit pincode (e.g., 380060)"
                  className="flex-1 bg-white border border-[#EAE5DF] px-3.5 py-2 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                />
                <button
                  type="submit"
                  className="border border-[#262523] bg-white text-[#262523] hover:bg-[#262523] hover:text-white text-[10px] uppercase tracking-widest px-4 py-2 transition cursor-pointer shrink-0"
                >
                  Check
                </button>
              </form>

              {pincodeError && (
                <p className="text-[11px] text-rose-600 mt-2">{pincodeError}</p>
              )}

              {deliveryInfo && (
                <div className="mt-3 p-3 bg-white border border-[#EAE5DF] text-xs space-y-1 max-w-sm">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[#262523] font-medium">
                      Estimated delivery:{" "}
                      <span className="text-emerald-700">{deliveryInfo.eta}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPincode("");
                        setDeliveryInfo(null);
                        setPincodeError("");
                      }}
                      className="text-[10px] uppercase tracking-widest text-[#7A746B] hover:text-[#262523] underline cursor-pointer shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                  <p className="text-[11px] text-[#6E685F]">
                    {deliveryInfo.zoneLabel}
                  </p>
                  <p className="text-[11px] text-[#5C5852]">
                    Cash on Delivery:{" "}
                    <span
                      className={
                        deliveryInfo.codAvailable
                          ? "text-emerald-700 font-medium"
                          : "text-rose-600 font-medium"
                      }
                    >
                      {deliveryInfo.codAvailable
                        ? "Available"
                        : "Not available for this pincode"}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Collapsible Accordions */}
            <div className="divide-y divide-[#EAE5DF] border-b border-[#EAE5DF]">
              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("ingredients")}
                  className="w-full py-3.5 md:py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-widest text-[#262523]">
                    Key Ingredients
                  </span>
                  <span className="text-sm text-[#5C5852]">
                    {openAccordion === "ingredients" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "ingredients" && (
                  <p className="pb-4 text-xs text-[#5C5852] leading-relaxed">
                    {activeProduct.keyIngredients ||
                      "Stabilized Botanical Actives, Hyaluronic Acid, Cold-Pressed Plant Oils, Vitamin E."}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("usage")}
                  className="w-full py-3.5 md:py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-widest text-[#262523]">
                    How to Use
                  </span>
                  <span className="text-sm text-[#5C5852]">
                    {openAccordion === "usage" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "usage" && (
                  <p className="pb-4 text-xs text-[#5C5852] leading-relaxed">
                    {activeProduct.howToUse ||
                      "Apply onto clean skin morning and evening, pressing gently until fully absorbed."}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => toggleAccordion("delivery")}
                  className="w-full py-3.5 md:py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-widest text-[#262523]">
                    Delivery &amp; Returns
                  </span>
                  <span className="text-sm text-[#5C5852]">
                    {openAccordion === "delivery" ? "−" : "+"}
                  </span>
                </button>
                {openAccordion === "delivery" && (
                  <p className="pb-4 text-xs text-[#5C5852] leading-relaxed">
                    {activeProduct.deliveryReturns ||
                      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews Section */}
      <section
        id="customer-reviews"
        className="bg-[#FAF8F5] md:bg-[#EFECE6] py-10 md:py-16 px-4 sm:px-6 border-t border-[#EAE5DF] md:border-none scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 md:mb-8 gap-4">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#262523] mb-2">
                Verified Customer Reviews
              </h2>
              <div className="flex items-center space-x-3">
                <span className="text-2xl md:text-3xl font-semibold text-[#262523]">
                  {averageRating}
                </span>
                <div>
                  <div className="flex text-amber-500 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3.5 h-3.5 fill-current ${
                          i < Math.round(Number(averageRating))
                            ? "text-amber-500"
                            : "text-[#D6D2CC]"
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#7A746B]">
                    Based on {totalReviewCount}{" "}
                    {totalReviewCount === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Buyer-Gated "Write a Review" / "Edit Your Review" Action */}
            <div className="self-start sm:self-auto">
              {!user ? (
                <button
                  type="button"
                  onClick={() => onNavigateLogin?.()}
                  className="border border-[#262523] bg-white text-[#262523] text-[10px] uppercase tracking-widest px-5 py-2.5 hover:bg-[#262523] hover:text-white transition cursor-pointer"
                >
                  Sign in to Review
                </button>
              ) : hasAlreadyReviewed ? (
                <button
                  type="button"
                  onClick={() => handleStartEditReview(existingUserReview)}
                  className="border border-[#B8934A] bg-white text-[#B8934A] hover:bg-[#B8934A] hover:text-white text-[10px] uppercase tracking-widest px-5 py-2.5 transition cursor-pointer"
                >
                  Edit Your Review
                </button>
              ) : isVerifiedBuyer ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingReviewId(null);
                    setShowReviewForm((prev) => !prev);
                    setReviewError("");
                  }}
                  className="border border-[#262523] bg-white text-[#262523] text-[10px] uppercase tracking-widest px-5 py-2.5 hover:bg-[#262523] hover:text-white transition cursor-pointer"
                >
                  {showReviewForm ? "Cancel" : "Write a Review"}
                </button>
              ) : (
                <p className="text-[11px] text-[#5C5852] bg-white border border-[#EAE5DF] px-4 py-2.5 max-w-xs">
                  Only verified buyers who have received this product can submit
                  a review.
                </p>
              )}
            </div>
          </div>

          {reviewSuccess && (
            <div className="mb-5 p-3.5 bg-[#F2EDE6] border border-[#B8934A]/50 text-xs text-[#262523]">
              {reviewSuccess}
            </div>
          )}

          {/* Interactive 5-Star Review Form (Create & Edit) */}
          {showReviewForm && (isVerifiedBuyer || editingReviewId) && (
            <form
              id="review-form-section"
              onSubmit={handleSubmitReview}
              className="mb-8 bg-white border border-[#EAE5DF] p-5 sm:p-6 max-w-2xl space-y-4 scroll-mt-24"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#262523]">
                {editingReviewId ? "Edit Your Review" : "Rate This Product"}
              </p>

              {reviewError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {reviewError}
                </div>
              )}

              {/* Interactive 5-Star Picker */}
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        setReviewError("");
                      }}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                    >
                      <svg
                        className={`w-6 h-6 fill-current ${
                          active ? "text-amber-500" : "text-[#D6D2CC]"
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                  );
                })}
                <span className="text-xs text-[#6E685F] ml-2">
                  {rating > 0 ? `${rating} / 5 stars` : "Select rating"}
                </span>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#7A746B] mb-1.5">
                  Review Title (Optional)
                </label>
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g., Silky texture and instant glow"
                  className="w-full border border-[#EAE5DF] bg-[#FAF8F5] px-4 py-2.5 text-xs text-[#262523] focus:outline-none focus:border-[#262523]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#7A746B] mb-1.5">
                  Your Review *
                </label>
                <textarea
                  rows="3"
                  required
                  value={reviewText}
                  onChange={(e) => {
                    setReviewText(e.target.value);
                    if (reviewError) setReviewError("");
                  }}
                  placeholder="Share your experience with this product..."
                  className="w-full border border-[#EAE5DF] bg-[#FAF8F5] px-4 py-2.5 text-xs text-[#262523] focus:outline-none focus:border-[#262523] resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="bg-[#262523] text-white hover:bg-[#3D3B38] text-[11px] uppercase tracking-widest px-6 py-3 transition cursor-pointer"
                >
                  {editingReviewId ? "Update Review" : "Submit Review"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm(false);
                    setEditingReviewId(null);
                    setReviewError("");
                  }}
                  className="border border-[#EAE5DF] bg-white text-[#5C5852] text-[11px] uppercase tracking-widest px-5 py-3 hover:text-[#262523] transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Reviews List */}
          <div className="space-y-3.5 md:space-y-4">
            {allReviews.map((review) => {
              const isOwnReview =
                user?.email &&
                review.authorEmail?.toLowerCase() === user.email.toLowerCase();

              return (
                <div
                  key={review.id}
                  className="bg-white p-4 sm:p-6 border border-[#EAE5DF]"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xs font-semibold text-[#262523]">
                          {review.title}
                        </h3>
                        {review.verified && (
                          <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                            ✓ Verified Buyer
                          </span>
                        )}
                      </div>
                      <div className="flex text-amber-500 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-3 h-3 ${
                              i < review.rating
                                ? "fill-current text-amber-500"
                                : "text-[#D6D2CC] fill-current"
                            }`}
                            viewBox="0 0 24 24"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-xs font-medium text-[#262523]">
                        {review.author}
                      </span>
                      <span className="block text-[10px] text-[#9A948C]">
                        {review.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#5C5852] leading-relaxed mt-3">
                    {review.comment}
                  </p>

                  {isOwnReview && (
                    <div className="flex items-center justify-end gap-4 mt-3 pt-3 border-t border-[#EAE5DF]">
                      <button
                        type="button"
                        onClick={() => handleStartEditReview(review)}
                        className="text-[10px] uppercase tracking-widest text-[#262523] hover:text-[#B8934A] hover:underline cursor-pointer"
                      >
                        Edit Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review.id)}
                        className="text-[10px] uppercase tracking-widest text-rose-600 hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* You May Also Like Section (2-Column on Mobile, 4-Column on Desktop) */}
      <section className="bg-[#EFECE6] md:bg-[#FAF8F5] py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#262523] mb-6 md:mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}