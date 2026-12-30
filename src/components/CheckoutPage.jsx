import { useState, useEffect } from "react";
import { COUPONS, calculateCouponDiscount } from "../utils/coupons";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function CheckoutPage({
  cartItems = [],
  user = null,
  onNavigateHome,
  onNavigateCart,
  onPlaceOrder,
}) {
  const addressKey = `celeste_addresses_${user?.email || "guest"}`;
  const ordersKey = `celeste_orders_${user?.email || "guest"}`;

  // Load saved addresses from AccountDashboard
  const [savedAddresses, setSavedAddresses] = useState(() =>
    readStorage(addressKey, [])
  );
  const [selectedAddressId, setSelectedAddressId] = useState(() => {
    const list = readStorage(addressKey, []);
    const def = list.find((a) => a.isDefault) || list[0];
    return def ? def.id : null;
  });

  // Toggle for "Choose Address" list & Add/Edit address form
  const [showAddressList, setShowAddressList] = useState(false);
  const [showNewAddressForm, setShowNewAddressForm] = useState(
    () => readStorage(addressKey, []).length === 0
  );
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Save/Edit address options
  const [addressLabel, setAddressLabel] = useState("Home");
  const [makeDefault, setMakeDefault] = useState(true);

  const [formData, setFormData] = useState(() => {
    const nameParts = (user?.name || "").trim().split(" ");
    return {
      email: user?.email || "",
      phone: user?.mobile || "",
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      address1: "",
      address2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "India",
      cardName: user?.name || "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      upiId: "",
    };
  });

  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [postalError, setPostalError] = useState("");
  const [formError, setFormError] = useState("");

  // Sync user email/phone & addresses if user logs in
  useEffect(() => {
    const list = readStorage(addressKey, []);
    setSavedAddresses(list);
    if (list.length > 0) {
      const def = list.find((a) => a.isDefault) || list[0];
      setSelectedAddressId(def.id);
      setShowNewAddressForm(false);
    }
    if (user) {
      setFormData((prev) => ({
        ...prev,
        email: prev.email || user.email || "",
        phone: prev.phone || user.mobile || "",
      }));
    }
  }, [user, addressKey]);

  const formatPrice = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.priceValue || 0) * item.quantity,
    0
  );

  // Coupons state (synced with CartPage & AccountDashboard)
  const usedCouponCodes = readStorage(ordersKey, [])
    .map((o) => o.couponCode?.toUpperCase())
    .filter(Boolean);
  const todayIso = new Date().toISOString().split("T")[0];

  const [couponInput, setCouponInput] = useState(
    () => localStorage.getItem("celeste_active_coupon") || ""
  );
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [showCouponDropdown, setShowCouponDropdown] = useState(false);

  useEffect(() => {
    const savedCode = localStorage.getItem("celeste_active_coupon");
    if (savedCode && subtotal > 0) {
      const res = calculateCouponDiscount(savedCode, subtotal, usedCouponCodes);
      if (res.valid) {
        setAppliedCoupon({
          code: res.coupon.code,
          discount: res.discount,
        });
      }
    }
  }, [subtotal]);

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply ?? couponInput).trim().toUpperCase();
    const result = calculateCouponDiscount(code, subtotal, usedCouponCodes);
    if (!result.valid) {
      setAppliedCoupon(null);
      setCouponError(result.error);
      return;
    }
    setAppliedCoupon({ code: result.coupon.code, discount: result.discount });
    setCouponInput(result.coupon.code);
    setCouponError("");
    setShowCouponDropdown(false);
    localStorage.setItem("celeste_active_coupon", result.coupon.code);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
    localStorage.removeItem("celeste_active_coupon");
  };

  const discountAmount = appliedCoupon?.discount || 0;
  const qualifiesForFreeStandard = subtotal >= 4000 || subtotal === 0;
  const standardCost = qualifiesForFreeStandard ? 0 : 250;
  const expressCost = 450;
  const deliveryCost =
    deliveryMethod === "express" ? expressCost : standardCost;
  const orderTotal = Math.max(0, subtotal - discountAmount + deliveryCost);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "postalCode") {
      if (value.trim() !== "" && !/^\d{6}$/.test(value.trim())) {
        setPostalError("Please enter a valid 6-digit Indian PIN code.");
      } else {
        setPostalError("");
      }
    }
  };

  // Start adding a brand new address
  const handleStartAddAddress = () => {
    const nameParts = (user?.name || "").trim().split(" ");
    setEditingAddressId(null);
    setAddressLabel("Home");
    setMakeDefault(savedAddresses.length === 0);
    setFormData((prev) => ({
      ...prev,
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      phone: user?.mobile || prev.phone,
      address1: "",
      address2: "",
      city: "",
      state: "",
      postalCode: "",
    }));
    setPostalError("");
    setFormError("");
    setShowAddressList(false);
    setShowNewAddressForm(true);
  };

  // Start editing an existing saved address
  const handleStartEditAddress = (addr) => {
    const nameParts = (addr.fullName || "").trim().split(" ");
    setEditingAddressId(addr.id);
    setAddressLabel(addr.label || "Home");
    setMakeDefault(Boolean(addr.isDefault));
    setFormData((prev) => ({
      ...prev,
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      phone: addr.phone || prev.phone,
      address1: addr.address || "",
      address2: "",
      city: addr.city || "",
      state: addr.state || "",
      postalCode: addr.pincode || "",
    }));
    setPostalError("");
    setFormError("");
    setShowAddressList(false);
    setShowNewAddressForm(true);
  };

  // Save new OR updated address
  const handleSaveAddress = () => {
    if (
      !formData.firstName.trim() ||
      !formData.address1.trim() ||
      !formData.city.trim() ||
      !formData.postalCode.trim()
    ) {
      setFormError("Please complete all required shipping fields to save.");
      return;
    }
    if (!/^\d{6}$/.test(formData.postalCode.trim())) {
      setPostalError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    const entryData = {
      fullName: `${formData.firstName} ${formData.lastName}`.trim(),
      phone: formData.phone || user?.mobile || "",
      address: formData.address2
        ? `${formData.address1}, ${formData.address2}`
        : formData.address1,
      city: formData.city,
      state: formData.state,
      pincode: formData.postalCode,
      label: addressLabel,
      isDefault: makeDefault,
    };

    let updated;
    let targetId;

    if (editingAddressId) {
      targetId = editingAddressId;
      updated = savedAddresses.map((a) => {
        if (a.id === editingAddressId) {
          return { ...entryData, id: editingAddressId };
        }
        return makeDefault ? { ...a, isDefault: false } : a;
      });
    } else {
      targetId = Date.now().toString();
      const newEntry = { ...entryData, id: targetId };
      updated = makeDefault
        ? [newEntry, ...savedAddresses.map((a) => ({ ...a, isDefault: false }))]
        : [...savedAddresses, newEntry];
    }

    setSavedAddresses(updated);
    setSelectedAddressId(targetId);
    localStorage.setItem(addressKey, JSON.stringify(updated));
    setEditingAddressId(null);
    setShowNewAddressForm(false);
    setShowAddressList(false);
    setFormError("");
    setPostalError("");
  };

  const selectedAddr =
    savedAddresses.find((a) => a.id === selectedAddressId) ||
    savedAddresses[0] ||
    null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email) {
      setFormError("Please enter your email address.");
      return;
    }

    if (showNewAddressForm || !selectedAddr) {
      if (
        !formData.firstName ||
        !formData.address1 ||
        !formData.city ||
        !formData.postalCode
      ) {
        setFormError(
          "Please complete all required contact and shipping fields."
        );
        return;
      }
      if (!/^\d{6}$/.test(formData.postalCode.trim())) {
        setPostalError("Please enter a valid 6-digit Indian PIN code.");
        return;
      }
    }

    if (paymentMethod === "upi" && !formData.upiId.trim()) {
      setFormError("Please enter a valid UPI ID (e.g., ananya@upi).");
      return;
    }

    setFormError("");
    localStorage.removeItem("celeste_active_coupon");

    const finalCustomer =
      !showNewAddressForm && selectedAddr
        ? {
            ...formData,
            firstName:
              selectedAddr.fullName?.split(" ")[0] || formData.firstName,
            lastName:
              selectedAddr.fullName?.split(" ").slice(1).join(" ") ||
              formData.lastName,
            phone: selectedAddr.phone || formData.phone,
            address1: selectedAddr.address,
            city: selectedAddr.city,
            state: selectedAddr.state,
            postalCode: selectedAddr.pincode,
          }
        : formData;

    if (onPlaceOrder) {
      onPlaceOrder({
        customer: finalCustomer,
        shippingAddress:
          !showNewAddressForm && selectedAddr ? selectedAddr : null,
        deliveryMethod,
        paymentMethod,
        deliveryCost,
        subtotal,
        discount: discountAmount,
        couponCode: appliedCoupon?.code || null,
        orderTotal,
        total: orderTotal,
        items: cartItems,
      });
    }
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen flex flex-col">
      {/* Minimal Top Checkout Header */}
      <header className="bg-[#FAF8F5] border-b border-[#EAE5DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center cursor-pointer group shrink-0"
          >
            <img
              src="/celeste-logo.png"
              alt="CELESTE — Beauty Beyond the Ordinary"
              className="h-[54px] md:h-[100px] w-auto max-w-none object-contain group-hover:opacity-85 transition"
            />
          </button>

          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#7A746B]">
            <svg
              className="w-3.5 h-3.5 text-[#262523]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="hidden sm:inline">Secure Encrypted Checkout</span>
            <span className="sm:hidden">Secure</span>
          </div>
        </div>
      </header>

      {/* Progress Stepper Bar */}
      <div className="bg-[#F3EFEA] border-b border-[#EAE5DF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center space-x-4 sm:space-x-6 text-[11px] overflow-x-auto">
          <button
            type="button"
            onClick={onNavigateCart}
            className="flex items-center space-x-2 text-[#262523] font-medium cursor-pointer shrink-0"
          >
            <span className="w-4 h-4 rounded-full bg-[#262523] text-white text-[9px] flex items-center justify-center">
              1
            </span>
            <span>Information</span>
          </button>

          <span className="text-[#9A948C]">—</span>

          <div className="flex items-center space-x-2 text-[#7A746B] shrink-0">
            <span className="w-4 h-4 rounded-full border border-[#9A948C] text-[9px] flex items-center justify-center">
              2
            </span>
            <span>Shipping</span>
          </div>

          <span className="text-[#9A948C]">—</span>

          <div className="flex items-center space-x-2 text-[#7A746B] shrink-0">
            <span className="w-4 h-4 rounded-full border border-[#9A948C] text-[9px] flex items-center justify-center">
              3
            </span>
            <span>Payment</span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Checkout Form & Bag Summary */}
      <form
        onSubmit={handleSubmit}
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start flex-grow"
      >
        {/* Left Column (2/3 width): Contact, Shipping, Delivery, Payment */}
        <div className="lg:col-span-2 space-y-10">
          {formError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-4 py-3">
              {formError}
            </div>
          )}

          {/* 1. Contact Information */}
          <section className="pb-8 border-b border-[#EAE5DF]">
            <h2 className="font-serif text-xl text-[#262523] mb-5">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="ananya.sharma@example.com"
                  className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                />
              </div>
              <div>
                <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+91 98250 12345"
                  className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                />
              </div>
            </div>
          </section>

          {/* 2. Shipping Address (Only Selected Visible + Choose Address + Edit + Add New) */}
          <section className="pb-8 border-b border-[#EAE5DF] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h2 className="font-serif text-xl text-[#262523]">
                Shipping Address
              </h2>

              {savedAddresses.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddressList((prev) => !prev);
                      setShowNewAddressForm(false);
                      setEditingAddressId(null);
                    }}
                    className={`border text-[10px] uppercase tracking-widest px-3.5 py-1.5 transition cursor-pointer ${
                      showAddressList
                        ? "border-[#B8934A] bg-[#B8934A] text-white"
                        : "border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white"
                    }`}
                  >
                    {showAddressList ? "Close List" : "Choose Address"}
                  </button>

                  {!showNewAddressForm && (
                    <button
                      type="button"
                      onClick={handleStartAddAddress}
                      className="border border-[#262523] text-[10px] uppercase tracking-widest px-3.5 py-1.5 hover:bg-[#262523] hover:text-white transition cursor-pointer"
                    >
                      + Add New Address
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Only the Currently Selected Address is Visible (with Edit Button) */}
            {!showNewAddressForm && !showAddressList && selectedAddr && (
              <div className="border border-[#262523] bg-[#F4EFE8] p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#262523]">
                      {selectedAddr.fullName}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 border border-[#B8934A]/50 text-[#8A6A2B]">
                      {selectedAddr.label}
                    </span>
                    {selectedAddr.isDefault && (
                      <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-[#262523] text-white">
                        Default
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStartEditAddress(selectedAddr)}
                    className="text-[10px] uppercase tracking-widest text-[#262523] hover:text-[#B8934A] underline cursor-pointer shrink-0"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-xs text-[#5C5852] leading-relaxed">
                  {selectedAddr.address}, {selectedAddr.city},{" "}
                  {selectedAddr.state} - {selectedAddr.pincode}
                </p>
                <p className="text-xs text-[#6E685F] mt-1">
                  Mobile: {selectedAddr.phone}
                </p>
              </div>
            )}

            {/* Openable "Choose Address" List (with Edit on each item) */}
            {showAddressList && savedAddresses.length > 0 && (
              <div className="border border-[#EAE5DF] bg-white p-4 space-y-3">
                <p className="text-[10px] uppercase tracking-widest text-[#7A746B] font-semibold">
                  Select a Saved Address
                </p>
                {savedAddresses.map((addr) => {
                  const isSelected = addr.id === selectedAddressId;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => {
                        setSelectedAddressId(addr.id);
                        setShowAddressList(false);
                        setFormError("");
                      }}
                      className={`border p-4 cursor-pointer transition ${
                        isSelected
                          ? "border-[#262523] bg-[#F4EFE8]"
                          : "border-[#EAE5DF] bg-[#FAF8F5] hover:border-[#9A948C]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={isSelected}
                          onChange={() => {
                            setSelectedAddressId(addr.id);
                            setShowAddressList(false);
                            setFormError("");
                          }}
                          className="mt-1 accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                        />
                        <div className="flex-1 min-w-0 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-[#262523]">
                                {addr.fullName}
                              </span>
                              <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 border border-[#B8934A]/50 text-[#8A6A2B]">
                                {addr.label}
                              </span>
                              {addr.isDefault && (
                                <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-[#262523] text-white">
                                  Default
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartEditAddress(addr);
                              }}
                              className="text-[10px] uppercase tracking-widest text-[#262523] hover:text-[#B8934A] underline cursor-pointer shrink-0"
                            >
                              Edit
                            </button>
                          </div>
                          <p className="text-[#5C5852]">
                            {addr.address}, {addr.city}, {addr.state} -{" "}
                            {addr.pincode}
                          </p>
                          <p className="text-[#6E685F] mt-0.5">
                            Mobile: {addr.phone}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add New / Edit Address Form */}
            {showNewAddressForm && (
              <div className="space-y-4 pt-3 border-t border-[#EAE5DF]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#262523]">
                  {editingAddressId ? "Edit Address" : "Add New Address"}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleChange("firstName", e.target.value)
                      }
                      placeholder="Ananya"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      placeholder="Sharma"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    value={formData.address1}
                    onChange={(e) => handleChange("address1", e.target.value)}
                    placeholder="42 Altamount Road, Kemps Corner"
                    className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                    Address Line 2 (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.address2}
                    onChange={(e) => handleChange("address2", e.target.value)}
                    placeholder="Apartment, suite, landmark, etc."
                    className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Mumbai"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      placeholder="Maharashtra"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={formData.postalCode}
                      onChange={(e) =>
                        handleChange("postalCode", e.target.value)
                      }
                      placeholder="400026"
                      className={`w-full bg-white border px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none ${
                        postalError
                          ? "border-rose-500 focus:border-rose-500"
                          : "border-[#EAE5DF] focus:border-[#262523]"
                      }`}
                    />
                    {postalError && (
                      <p className="text-[10px] text-rose-600 mt-1">
                        {postalError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
                  {["Home", "Work"].map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setAddressLabel(lbl)}
                      className={`px-3.5 py-1 border rounded-full cursor-pointer ${
                        addressLabel === lbl
                          ? "border-[#262523] bg-[#262523] text-white"
                          : "border-[#EAE5DC] bg-white text-[#5C5852]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                  <label className="flex items-center gap-2 text-xs text-[#5C5852] sm:ml-auto">
                    <input
                      type="checkbox"
                      checked={makeDefault}
                      onChange={(e) => setMakeDefault(e.target.checked)}
                    />
                    Set as default
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveAddress}
                    className="bg-[#262523] text-white text-[10px] uppercase tracking-widest px-5 py-2.5 hover:bg-[#3D3B38] transition cursor-pointer"
                  >
                    {editingAddressId
                      ? "Update Address"
                      : "Save & Use This Address"}
                  </button>
                  {savedAddresses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowNewAddressForm(false);
                        setEditingAddressId(null);
                      }}
                      className="border border-[#EAE5DF] bg-white text-[#5C5852] text-[10px] uppercase tracking-widest px-5 py-2.5 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* 3. Delivery Method */}
          <section className="pb-8 border-b border-[#EAE5DF]">
            <h2 className="font-serif text-xl text-[#262523] mb-5">
              Delivery Method
            </h2>

            <div className="space-y-3">
              <label
                onClick={() => setDeliveryMethod("standard")}
                className={`flex items-center justify-between p-4 border bg-white cursor-pointer transition ${
                  deliveryMethod === "standard"
                    ? "border-[#262523]"
                    : "border-[#EAE5DF] hover:border-[#9A948C]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "standard"}
                    onChange={() => setDeliveryMethod("standard")}
                    className="accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-medium text-[#262523]">
                      Standard Delivery
                    </span>
                    <span className="block text-[11px] text-[#7A746B]">
                      Arrives within 3–5 business days
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#262523]">
                  {standardCost === 0 ? "FREE" : formatPrice(standardCost)}
                </span>
              </label>

              <label
                onClick={() => setDeliveryMethod("express")}
                className={`flex items-center justify-between p-4 border bg-white cursor-pointer transition ${
                  deliveryMethod === "express"
                    ? "border-[#262523]"
                    : "border-[#EAE5DF] hover:border-[#9A948C]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "express"}
                    onChange={() => setDeliveryMethod("express")}
                    className="accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-medium text-[#262523]">
                      Express Dispatch
                    </span>
                    <span className="block text-[11px] text-[#7A746B]">
                      Guaranteed delivery in 1–2 business days
                    </span>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#262523]">
                  {formatPrice(expressCost)}
                </span>
              </label>
            </div>
          </section>

          {/* 4. Payment Method & Secure Payment */}
          <section className="space-y-4">
            <h2 className="font-serif text-xl text-[#262523] mb-4">
              Payment Method
            </h2>

            <div className="space-y-3 pb-2">
              <label
                onClick={() => setPaymentMethod("card")}
                className={`flex items-center justify-between p-4 border bg-white cursor-pointer transition ${
                  paymentMethod === "card"
                    ? "border-[#262523]"
                    : "border-[#EAE5DF] hover:border-[#9A948C]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-medium text-[#262523]">
                      Credit / Debit Card
                    </span>
                    <span className="block text-[11px] text-[#7A746B]">
                      Visa, Mastercard, RuPay &amp; American Express
                    </span>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#7A746B]">
                  Instant
                </span>
              </label>

              <label
                onClick={() => setPaymentMethod("upi")}
                className={`flex items-center justify-between p-4 border bg-white cursor-pointer transition ${
                  paymentMethod === "upi"
                    ? "border-[#262523]"
                    : "border-[#EAE5DF] hover:border-[#9A948C]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                    className="accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-medium text-[#262523]">
                      UPI (GPay, PhonePe, Paytm, BHIM)
                    </span>
                    <span className="block text-[11px] text-[#7A746B]">
                      Pay directly via your verified UPI handle
                    </span>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#7A746B]">
                  Zero Fee
                </span>
              </label>

              <label
                onClick={() => setPaymentMethod("cod")}
                className={`flex items-center justify-between p-4 border bg-white cursor-pointer transition ${
                  paymentMethod === "cod"
                    ? "border-[#262523]"
                    : "border-[#EAE5DF] hover:border-[#9A948C]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="accent-[#262523] w-3.5 h-3.5 cursor-pointer"
                  />
                  <div>
                    <span className="block text-xs font-medium text-[#262523]">
                      Cash on Delivery (COD)
                    </span>
                    <span className="block text-[11px] text-[#7A746B]">
                      Pay in cash upon doorstep delivery
                    </span>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-emerald-700 font-medium">
                  Available
                </span>
              </label>
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-4 pt-2">
                <div className="bg-[#F6ECEA] border border-[#E7D3CF] px-4 py-2.5 text-[11px] text-[#7C534C]">
                  <strong>Demo Payment Gateway</strong> — Your card will not be
                  charged actual funds.
                </div>

                <div>
                  <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={formData.cardName}
                    onChange={(e) => handleChange("cardName", e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                    Card Number
                  </label>
                  <input
                    type="text"
                    maxLength={19}
                    value={formData.cardNumber}
                    onChange={(e) => handleChange("cardNumber", e.target.value)}
                    placeholder="4532 8910 2345 6789"
                    className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      value={formData.expiry}
                      onChange={(e) => handleChange("expiry", e.target.value)}
                      placeholder="08/29"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                      Security Code (CVV)
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      value={formData.cvv}
                      onChange={(e) => handleChange("cvv", e.target.value)}
                      placeholder="•••"
                      className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "upi" && (
              <div className="space-y-3 pt-2">
                <div className="bg-[#F6ECEA] border border-[#E7D3CF] px-4 py-2.5 text-[11px] text-[#7C534C]">
                  <strong>Demo UPI Collect</strong> — Enter any UPI handle to
                  simulate instant confirmation.
                </div>
                <div>
                  <label className="block text-[9px] font-semibold uppercase tracking-widest text-[#7A746B] mb-1.5">
                    UPI ID *
                  </label>
                  <input
                    type="text"
                    value={formData.upiId}
                    onChange={(e) => handleChange("upiId", e.target.value)}
                    placeholder="ananya@okicici"
                    className="w-full bg-white border border-[#EAE5DF] px-3.5 py-2.5 text-xs text-[#262523] placeholder-[#B0AAA2] focus:outline-none focus:border-[#262523]"
                  />
                </div>
              </div>
            )}

            {paymentMethod === "cod" && (
              <div className="bg-[#EFECE6]/80 border border-[#EAE5DF] p-4 text-xs text-[#5C5852] leading-relaxed">
                Please keep{" "}
                <strong className="text-[#262523]">
                  {formatPrice(orderTotal)}
                </strong>{" "}
                ready in cash at the time of delivery. Our CELESTE courier
                partner will verify your order via SMS before arrival.
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-4 hover:bg-[#3D3B38] transition cursor-pointer"
              >
                {paymentMethod === "cod"
                  ? `Confirm Cash on Delivery Order (${formatPrice(orderTotal)})`
                  : `Place Order (${formatPrice(orderTotal)})`}
              </button>
            </div>
          </section>
        </div>

        {/* Right Column (1/3 width): Sticky "In Your Bag" Summary Card */}
        <aside className="bg-white border border-[#EAE5DF] p-5 sm:p-6 lg:sticky lg:top-8">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#EAE5DF]">
            <h3 className="font-serif text-lg text-[#262523]">In Your Bag</h3>
            <button
              type="button"
              onClick={onNavigateCart}
              className="text-[11px] text-[#7A746B] underline hover:text-[#262523] cursor-pointer"
            >
              Edit
            </button>
          </div>

          <div className="space-y-4 pb-5 border-b border-[#EAE5DF]">
            {cartItems.map((item) => {
              const itemKey = `${item.id}-${item.selectedSize || "default"}`;
              const lineTotal = (item.priceValue || 0) * item.quantity;
              return (
                <div key={itemKey} className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-[#EFECE6] shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#262523] truncate">
                      {item.name} ×{item.quantity}
                    </p>
                    {item.selectedSize && (
                      <p className="text-[10px] text-[#7A746B]">
                        Size: {item.selectedSize}
                      </p>
                    )}
                    <p className="text-xs font-medium text-[#262523] mt-0.5">
                      {formatPrice(lineTotal)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Apply Coupon Section with Dropdown List */}
          <div className="border-b border-[#EAE5DF] py-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] uppercase tracking-widest text-[#7A746B] font-semibold">
                Apply Coupon
              </p>
              <button
                type="button"
                onClick={() => setShowCouponDropdown((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#B8934A] hover:underline cursor-pointer"
              >
                <span>
                  {showCouponDropdown ? "Hide Coupons" : "View Coupons"}
                </span>
                <svg
                  className={`w-3 h-3 transition-transform ${
                    showCouponDropdown ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value.toUpperCase());
                  if (couponError) setCouponError("");
                }}
                placeholder="Enter coupon code"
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
                  className="bg-[#262523] text-white hover:bg-[#3D3B38] text-[10px] uppercase tracking-widest px-3.5 py-2 transition cursor-pointer shrink-0"
                >
                  Apply
                </button>
              )}
            </div>

            {couponError && (
              <p className="text-[10px] text-rose-600 mt-1.5">{couponError}</p>
            )}
            {appliedCoupon && (
              <p className="text-[10px] text-emerald-700 mt-1.5 font-medium">
                {appliedCoupon.code} applied — saved{" "}
                {formatPrice(discountAmount)}!
              </p>
            )}

            {/* Coupon Dropdown List showing each coupon's offer */}
            {showCouponDropdown && (
              <div className="mt-3 border border-[#EAE5DF] bg-[#FAF8F5] divide-y divide-[#EAE5DF] max-h-64 overflow-y-auto">
                {COUPONS.map((c) => {
                  const isUsed = usedCouponCodes.includes(c.code);
                  const isExpired = c.expiryIso < todayIso;
                  const isApplied = appliedCoupon?.code === c.code;
                  const isEligible =
                    !isUsed && !isExpired && subtotal >= c.minSpend;

                  return (
                    <div
                      key={c.code}
                      className={`p-3 flex items-start justify-between gap-2 ${
                        isApplied ? "bg-[#F4EFE8]" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[11px] font-mono font-semibold text-[#262523] border border-dashed border-[#B8934A] bg-white px-1.5 py-0.5">
                            {c.code}
                          </span>
                          <span className="text-[11px] font-medium text-[#B8934A]">
                            {c.title}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#6E685F]">
                          {c.minSpend > 0
                            ? `Min. spend ${formatPrice(c.minSpend)}`
                            : "No minimum spend"}
                          {" • "}Valid till {c.expiryIso}
                        </p>
                        {!isEligible && !isUsed && !isExpired && (
                          <p className="text-[10px] text-rose-600 mt-0.5">
                            Add {formatPrice(c.minSpend - subtotal)} more to
                            unlock
                          </p>
                        )}
                      </div>

                      {isUsed ? (
                        <span className="text-[9px] uppercase tracking-widest text-[#9A948C] shrink-0 pt-1">
                          Used
                        </span>
                      ) : isExpired ? (
                        <span className="text-[9px] uppercase tracking-widest text-rose-500 shrink-0 pt-1">
                          Expired
                        </span>
                      ) : isApplied ? (
                        <span className="text-[9px] uppercase tracking-widest text-emerald-700 font-semibold shrink-0 pt-1">
                          Applied
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleApplyCoupon(c.code)}
                          disabled={!isEligible}
                          className={`text-[10px] uppercase tracking-widest px-2.5 py-1 border shrink-0 transition ${
                            isEligible
                              ? "border-[#262523] text-[#262523] hover:bg-[#262523] hover:text-white cursor-pointer"
                              : "border-[#EAE5DF] text-[#B0AAA2] cursor-not-allowed"
                          }`}
                        >
                          Apply
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-2.5 py-4 text-xs border-b border-[#EAE5DF]">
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
              <span>Delivery</span>
              <span className="text-emerald-700 font-medium">
                {deliveryCost === 0 ? "Free" : formatPrice(deliveryCost)}
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between pt-4">
            <span className="text-sm font-medium text-[#262523]">Total</span>
            <span className="text-base font-semibold text-[#262523]">
              {formatPrice(orderTotal)}
            </span>
          </div>
        </aside>
      </form>

      {/* Minimal Bottom Checkout Bar */}
      <footer className="border-t border-[#EAE5DF] bg-[#FAF8F5] py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#9A948C] gap-2">
          <p>
            © {new Date().getFullYear()} CELESTE. All rights reserved. Secure
            demo checkout.
          </p>
          <p>Client Concierge: concierge@celestebeauty.in</p>
        </div>
      </footer>
    </div>
  );
}