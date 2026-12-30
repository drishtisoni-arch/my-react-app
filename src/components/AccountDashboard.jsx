import { useState, useEffect } from "react";

const COUPONS = [
  {
    code: "CELESTE15",
    title: "Flat 15% off",
    minSpend: "On your first luxury ritual order",
    expiry: "31 Dec 2026",
    expiryIso: "2026-12-31",
    category: "Trending",
    discountPct: 15,
  },
  {
    code: "CELESTE10",
    title: "Flat 10% off",
    minSpend: "On min. purchase of ₹1,999",
    expiry: "31 Mar 2027",
    expiryIso: "2027-03-31",
    category: "Discount",
    discountPct: 10,
  },
  {
    code: "GLOW500",
    title: "Flat ₹500 off",
    minSpend: "On min. purchase of ₹4,000",
    expiry: "15 Jan 2027",
    expiryIso: "2027-01-15",
    category: "Expiring Soon",
    discountPct: 12,
  },
  {
    code: "LUXE20",
    title: "Flat 20% off",
    minSpend: "On orders above ₹10,000",
    expiry: "28 Feb 2027",
    expiryIso: "2027-02-28",
    category: "Trending",
    discountPct: 20,
  },
];

const TIMELINE_STEPS = ["Order Placed", "Packed", "Shipped", "Delivered"];

function getTimelineIndex(status = "Processing") {
  const s = status.toLowerCase();
  if (s === "delivered" || s === "return requested") return 3;
  if (s === "shipped" || s === "out for delivery") return 2;
  if (s === "packed") return 1;
  return 0;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function AccountDashboard({
  user,
  initialSection = "overview",
  orders = [],
  onUpdateOrders,
  onBuyAgain,
  onReviewProduct,
  onUpdateUser,
  onLogout,
  onDeleteAccount,
  onNavigate,
}) {
  const [activeSection, setActiveSection] = useState(initialSection);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingMobile, setIsEditingMobile] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);

  // Sync if user clicks a specific dropdown link in Navbar
  useEffect(() => {
    if (initialSection === "edit-profile") {
      setActiveSection("profile");
      setIsEditingProfile(true);
    } else {
      setActiveSection(initialSection || "overview");
      setIsEditingProfile(false);
    }
    setIsEditingMobile(false);
    setIsEditingEmail(false);
  }, [initialSection]);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
    gender: user?.gender || "",
    birthday: user?.birthday || "",
    location: user?.location || "",
    altMobile: user?.altMobile || "",
    hintName: user?.hintName || "",
  });
  const [profileSavedMsg, setProfileSavedMsg] = useState("");

  // Keep profileForm in sync if user prop changes
  useEffect(() => {
    setProfileForm({
      name: user?.name || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
      gender: user?.gender || "",
      birthday: user?.birthday || "",
      location: user?.location || "",
      altMobile: user?.altMobile || "",
      hintName: user?.hintName || "",
    });
  }, [user]);

  // Change Password state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordStatus, setPasswordStatus] = useState(null);

  // Forgot Password (Email / SMS / WhatsApp - Demo OTP) state
  const [showForgotFlow, setShowForgotFlow] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotChannel, setForgotChannel] = useState("email");
  const [forgotTarget, setForgotTarget] = useState(user?.email || "");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [forgotNewPassword, setForgotNewPassword] = useState("");
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState("");
  const [forgotStatus, setForgotStatus] = useState(null);

  // Coupons state
  const [couponFilter, setCouponFilter] = useState("All");
  const [copiedCode, setCopiedCode] = useState("");

  // Orders search, filter & modal state
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Addresses state (Add, Edit, Delete, Set Default)
  const addressKey = `celeste_addresses_${user?.email || "guest"}`;
  const [addresses, setAddresses] = useState(() => readStorage(addressKey, []));
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    fullName: user?.name || "",
    phone: user?.mobile || "",
    pincode: "",
    address: "",
    city: "",
    state: "",
    label: "Home",
    isDefault: true,
  });

  // Saved Cards state
  const cardsKey = `celeste_cards_${user?.email || "guest"}`;
  const [savedCards, setSavedCards] = useState(() => readStorage(cardsKey, []));
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardForm, setCardForm] = useState({
    holderName: user?.name || "",
    number: "",
    expiry: "",
  });

  // Saved UPI state
  const upiKey = `celeste_upi_${user?.email || "guest"}`;
  const [savedUpis, setSavedUpis] = useState(() => readStorage(upiKey, []));
  const [newUpi, setNewUpi] = useState("");
  const [upiError, setUpiError] = useState("");

  // Delete account state
  const [agreeDelete, setAgreeDelete] = useState(false);

  // Persist user-scoped data
  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(addressKey, JSON.stringify(addresses));
    }
  }, [addresses, addressKey, user]);

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(cardsKey, JSON.stringify(savedCards));
    }
  }, [savedCards, cardsKey, user]);

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(upiKey, JSON.stringify(savedUpis));
    }
  }, [savedUpis, upiKey, user]);

  // Save profile details (with localStorage key migration when email changes)
  const handleSaveProfile = (e) => {
    e.preventDefault();
    const oldEmail = user?.email?.trim();
    const newEmail = profileForm.email?.trim();

    if (
      oldEmail &&
      newEmail &&
      oldEmail.toLowerCase() !== newEmail.toLowerCase()
    ) {
      // 1. Migrate user-scoped localStorage keys to the new email
      const prefixes = [
        "celeste_cart_",
        "celeste_wishlist_",
        "celeste_orders_",
        "celeste_addresses_",
        "celeste_cards_",
        "celeste_upi_",
      ];
      prefixes.forEach((prefix) => {
        const existing = localStorage.getItem(`${prefix}${oldEmail}`);
        if (existing !== null) {
          localStorage.setItem(`${prefix}${newEmail}`, existing);
          localStorage.removeItem(`${prefix}${oldEmail}`);
        }
      });

      // 2. Update the email inside celeste_registered_users
      const users = readStorage("celeste_registered_users", []);
      const updatedUsers = users.map((u) =>
        u.email?.toLowerCase() === oldEmail.toLowerCase()
          ? { ...u, ...profileForm, email: newEmail }
          : u
      );
      localStorage.setItem(
        "celeste_registered_users",
        JSON.stringify(updatedUsers)
      );
    }

    onUpdateUser?.({ ...user, ...profileForm, email: newEmail });
    setIsEditingProfile(false);
    setIsEditingMobile(false);
    setIsEditingEmail(false);
    setProfileSavedMsg("Profile details saved successfully.");
    setTimeout(() => setProfileSavedMsg(""), 3000);
  };

  // Change password (using current password)
  const handleChangePassword = (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordStatus({
        type: "error",
        text: "Please fill in all password fields.",
      });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordStatus({
        type: "error",
        text: "New password must be at least 6 characters long.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({
        type: "error",
        text: "New password and confirm password do not match.",
      });
      return;
    }

    try {
      const users = readStorage("celeste_registered_users", []);
      const idx = users.findIndex(
        (u) => u.email?.toLowerCase() === user?.email?.toLowerCase()
      );
      if (idx > -1) {
        if (users[idx].password && users[idx].password !== currentPassword) {
          setPasswordStatus({
            type: "error",
            text: "Current password is incorrect.",
          });
          return;
        }
        users[idx] = { ...users[idx], password: newPassword };
        localStorage.setItem("celeste_registered_users", JSON.stringify(users));
      }
    } catch {
      // ignore storage errors
    }

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setPasswordStatus({
      type: "success",
      text: "Your password has been updated successfully.",
    });
    setTimeout(() => setPasswordStatus(null), 4000);
  };

  // Forgot Password handlers (Demo codes for Email, SMS & WhatsApp)
  const handleChannelChange = (channel) => {
    setForgotChannel(channel);
    setForgotTarget(channel === "email" ? user?.email || "" : user?.mobile || "");
    setForgotStatus(null);
  };

  const handleSendForgotOtp = (e) => {
    e.preventDefault();
    if (!forgotTarget.trim()) {
      setForgotStatus({
        type: "error",
        text: `Please enter your ${
          forgotChannel === "email" ? "email address" : "mobile number"
        }.`,
      });
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setEnteredOtp("");
    setForgotStep(2);
    setForgotStatus({
      type: "success",
      text: `Verification code sent via ${forgotChannel.toUpperCase()} to ${forgotTarget}. (Demo code: ${code})`,
    });
  };

  const handleVerifyForgotOtp = (e) => {
    e.preventDefault();
    if (enteredOtp.trim() !== generatedOtp) {
      setForgotStatus({
        type: "error",
        text: "Invalid verification code. Please check and try again.",
      });
      return;
    }
    setForgotStep(3);
    setForgotStatus({
      type: "success",
      text: "Code verified! Enter your new password below.",
    });
  };

  const handleSaveForgotPassword = (e) => {
    e.preventDefault();
    if (forgotNewPassword.length < 6) {
      setForgotStatus({
        type: "error",
        text: "New password must be at least 6 characters long.",
      });
      return;
    }
    if (forgotNewPassword !== forgotConfirmPassword) {
      setForgotStatus({
        type: "error",
        text: "New password and confirm password do not match.",
      });
      return;
    }

    try {
      const users = readStorage("celeste_registered_users", []);
      const idx = users.findIndex(
        (u) => u.email?.toLowerCase() === user?.email?.toLowerCase()
      );
      if (idx > -1) {
        users[idx] = { ...users[idx], password: forgotNewPassword };
        localStorage.setItem("celeste_registered_users", JSON.stringify(users));
      }
    } catch {
      // ignore storage errors
    }

    setShowForgotFlow(false);
    setForgotStep(1);
    setGeneratedOtp("");
    setEnteredOtp("");
    setForgotNewPassword("");
    setForgotConfirmPassword("");
    setForgotStatus(null);
    setPasswordStatus({
      type: "success",
      text: "Password updated via Forgot Password verification.",
    });
    setTimeout(() => setPasswordStatus(null), 4000);
  };

  // Coupons helpers
  const usedCouponCodes = new Set(
    orders.map((o) => o.couponCode?.toUpperCase()).filter(Boolean)
  );
  const todayIso = new Date().toISOString().split("T")[0];

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 2000);
  };

  // Order status update (Processing / Packed / Shipped / Delivered / Cancelled / Return Requested)
  const updateOrderStatus = (invoiceNumber, newStatus) => {
    const updated = orders.map((o) =>
      o.invoiceNumber === invoiceNumber ? { ...o, status: newStatus } : o
    );
    if (onUpdateOrders) {
      onUpdateOrders(updated);
    } else if (user?.email) {
      localStorage.setItem(
        `celeste_orders_${user.email}`,
        JSON.stringify(updated)
      );
    }
    if (selectedOrder?.invoiceNumber === invoiceNumber) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  // Addresses handlers (with safe ID handling & smooth scroll)
  const resetAddressForm = () => {
    setAddressForm({
      fullName: user?.name || "",
      phone: user?.mobile || "",
      pincode: "",
      address: "",
      city: "",
      state: "",
      label: "Home",
      isDefault: false,
    });
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  const handleEditAddress = (addr, index) => {
    const safeId = addr.id || `addr_${index}_${Date.now()}`;
    if (!addr.id) {
      setAddresses((prev) =>
        prev.map((item, idx) => (idx === index ? { ...item, id: safeId } : item))
      );
    }
    setAddressForm({
      fullName: addr.fullName || "",
      phone: addr.phone || "",
      pincode: addr.pincode || "",
      address: addr.address || "",
      city: addr.city || "",
      state: addr.state || "",
      label: addr.label || "Home",
      isDefault: Boolean(addr.isDefault),
    });
    setEditingAddressId(safeId);
    setShowAddressForm(true);

    setTimeout(() => {
      document
        .getElementById("address-form-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (editingAddressId) {
      setAddresses((prev) =>
        prev.map((addr) => {
          if (addr.id === editingAddressId) {
            return { ...addressForm, id: editingAddressId };
          }
          return addressForm.isDefault ? { ...addr, isDefault: false } : addr;
        })
      );
    } else {
      const newEntry = { ...addressForm, id: Date.now().toString() };
      setAddresses((prev) =>
        addressForm.isDefault
          ? [newEntry, ...prev.map((a) => ({ ...a, isDefault: false }))]
          : [...prev, newEntry]
      );
    }
    resetAddressForm();
  };

  const handleSetDefaultAddress = (id) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === id }))
    );
  };

  const handleDeleteAddress = (id) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  // Saved Cards
  const handleAddCard = (e) => {
    e.preventDefault();
    const digits = cardForm.number.replace(/\D/g, "");
    if (digits.length < 4) return;
    setSavedCards((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        holderName: cardForm.holderName.trim() || user?.name,
        last4: digits.slice(-4),
        expiry: cardForm.expiry.trim() || "12/28",
      },
    ]);
    setCardForm({ holderName: user?.name || "", number: "", expiry: "" });
    setShowCardForm(false);
  };

  // Saved UPI
  const handleAddUpi = (e) => {
    e.preventDefault();
    const trimmed = newUpi.trim();
    if (!trimmed.includes("@")) {
      setUpiError("Please enter a valid UPI ID (e.g., name@okaxis).");
      return;
    }
    setUpiError("");
    if (!savedUpis.includes(trimmed)) {
      setSavedUpis((prev) => [...prev, trimmed]);
    }
    setNewUpi("");
  };

  const filteredCoupons =
    couponFilter === "All"
      ? COUPONS
      : COUPONS.filter((c) => c.category === couponFilter);

  const filteredOrders = orders.filter((ord) => {
    const status = (ord.status || "Processing").toLowerCase();
    const matchesStatus =
      orderStatusFilter === "All" ||
      (orderStatusFilter === "On the Way" &&
        ["processing", "packed", "shipped", "out for delivery"].includes(
          status
        )) ||
      (orderStatusFilter === "Delivered" && status === "delivered") ||
      (orderStatusFilter === "Cancelled" && status === "cancelled");

    if (!matchesStatus) return false;
    if (!orderSearch.trim()) return true;
    const q = orderSearch.toLowerCase();
    return (
      ord.invoiceNumber?.toLowerCase().includes(q) ||
      ord.items?.some((item) => item.name?.toLowerCase().includes(q))
    );
  });

  const navItemClass = (id) =>
    `block w-full text-left text-xs py-1.5 transition cursor-pointer ${
      activeSection === id
        ? "text-[#B8934A] font-semibold"
        : "text-[#5C5852] hover:text-[#262523]"
    }`;

  const mobileTabs = [
    { id: "overview", label: "Overview" },
    { id: "orders", label: "Orders" },
    { id: "coupons", label: "Coupons" },
    { id: "profile", label: "Profile" },
    { id: "addresses", label: "Addresses" },
    { id: "cards", label: "Cards" },
    { id: "upi", label: "UPI" },
    { id: "delete", label: "Delete" },
  ];

  return (
    <main className="bg-[#FAF8F5] text-[#262523] min-h-[75vh] py-8 md:py-14 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Bar */}
        <div className="border-b border-[#E6E0D6] pb-4 mb-5 md:mb-6">
          <h1 className="font-serif text-2xl text-[#262523]">Account</h1>
          <p className="text-xs text-[#6E685F] mt-0.5">{user?.name}</p>
        </div>

        {/* Mobile / Tablet Horizontal Scrollable Tabs */}
        <div className="flex md:hidden gap-2 overflow-x-auto pb-3 mb-5 -mx-1 px-1">
          {mobileTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveSection(tab.id);
                setIsEditingProfile(false);
                setIsEditingMobile(false);
                setIsEditingEmail(false);
              }}
              className={`shrink-0 px-3.5 py-2 text-[11px] uppercase tracking-wider border transition cursor-pointer ${
                activeSection === tab.id
                  ? "bg-[#262523] text-white border-[#262523]"
                  : "bg-white text-[#5C5852] border-[#EAE5DC]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden md:block md:col-span-3 md:border-r md:border-[#E6E0D6] md:pr-6 space-y-5">
            <div>
              <button
                type="button"
                onClick={() => setActiveSection("overview")}
                className={navItemClass("overview")}
              >
                Overview
              </button>
            </div>

            <div className="border-t border-[#EAE5DC] pt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9890] font-semibold mb-2">
                Orders
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("orders")}
                className={navItemClass("orders")}
              >
                Orders &amp; Returns
              </button>
            </div>

            <div className="border-t border-[#EAE5DC] pt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9890] font-semibold mb-2">
                Credits
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("coupons")}
                className={navItemClass("coupons")}
              >
                Coupons
              </button>
            </div>

            <div className="border-t border-[#EAE5DC] pt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9890] font-semibold mb-2">
                Account
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSection("profile");
                    setIsEditingProfile(false);
                    setIsEditingMobile(false);
                    setIsEditingEmail(false);
                  }}
                  className={navItemClass("profile")}
                >
                  Profile &amp; Password
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("cards")}
                  className={navItemClass("cards")}
                >
                  Saved Cards
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("upi")}
                  className={navItemClass("upi")}
                >
                  Saved UPI
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("addresses")}
                  className={navItemClass("addresses")}
                >
                  Addresses
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("delete")}
                  className={navItemClass("delete")}
                >
                  Delete Account
                </button>
              </div>
            </div>

            <div className="border-t border-[#EAE5DC] pt-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9890] font-semibold mb-2">
                Legal
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => onNavigate?.("terms")}
                  className="block w-full text-left text-xs py-1 text-[#5C5852] hover:text-[#262523] cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.("privacy")}
                  className="block w-full text-left text-xs py-1 text-[#5C5852] hover:text-[#262523] cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.("refund")}
                  className="block w-full text-left text-xs py-1 text-[#5C5852] hover:text-[#262523] cursor-pointer"
                >
                  Refund Policy
                </button>
              </div>
            </div>
          </aside>

          {/* Right Panel */}
          <section className="md:col-span-9 bg-white border border-[#EAE5DC] p-5 sm:p-8 min-h-[420px]">
            {/* 1. OVERVIEW */}
            {activeSection === "overview" && (
              <div>
                <div className="bg-[#F4EFE8] border border-[#EAE5DC] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#262523] text-white flex items-center justify-center font-serif text-2xl shrink-0">
                      {user?.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#262523] truncate">
                        {user?.name}
                      </p>
                      <p className="text-xs text-[#6E685F] truncate">
                        {user?.email}
                      </p>
                      {user?.mobile && (
                        <p className="text-xs text-[#6E685F]">{user.mobile}</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSection("profile");
                      setIsEditingProfile(true);
                    }}
                    className="border border-[#262523] text-[#262523] hover:bg-[#262523] hover:text-white text-[10px] uppercase tracking-widest px-4 py-2 transition cursor-pointer shrink-0"
                  >
                    Edit Profile
                  </button>
                </div>

                {/* Quick Access Tile Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {[
                    {
                      id: "orders",
                      title: "Orders",
                      desc: "Check order status, timeline & history",
                    },
                    {
                      id: "wishlist-nav",
                      title: "Collections & Wishlist",
                      desc: "All your curated beauty favorites",
                    },
                    {
                      id: "coupons",
                      title: "Coupons",
                      desc: "Manage coupons for extra discounts",
                    },
                    {
                      id: "cards",
                      title: "Saved Cards",
                      desc: "Save cards for faster checkout",
                    },
                    {
                      id: "upi",
                      title: "Saved UPI",
                      desc: "View and manage your UPI IDs",
                    },
                    {
                      id: "addresses",
                      title: "Addresses",
                      desc: "Add, edit & set default delivery address",
                    },
                    {
                      id: "profile",
                      title: "Profile & Password",
                      desc: "Update personal details & security",
                    },
                  ].map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        if (tile.id === "wishlist-nav") {
                          onNavigate?.("wishlist-page");
                        } else {
                          setActiveSection(tile.id);
                          setIsEditingProfile(false);
                        }
                      }}
                      className="border border-[#EAE5DC] hover:border-[#B8934A] bg-[#FAF8F5] p-5 sm:p-6 text-center transition cursor-pointer"
                    >
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#262523] mb-1.5">
                        {tile.title}
                      </p>
                      <p className="text-[11px] text-[#6E685F]">{tile.desc}</p>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full sm:w-auto bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-[0.2em] px-8 py-3 transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}

            {/* 2. ORDERS & RETURNS */}
            {activeSection === "orders" && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAE5DC] pb-4 mb-4">
                  <h2 className="font-serif text-xl text-[#262523]">
                    Orders &amp; Returns ({orders.length})
                  </h2>
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search invoice or product..."
                    className="border border-[#EAE5DC] px-3.5 py-2 text-xs text-[#262523] bg-[#FAF8F5] focus:outline-none focus:border-[#262523] w-full sm:w-64"
                  />
                </div>

                {/* Status Filter Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {["All", "On the Way", "Delivered", "Cancelled"].map(
                    (chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setOrderStatusFilter(chip)}
                        className={`px-3.5 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                          orderStatusFilter === chip
                            ? "border-[#B8934A] bg-[#FAF8F5] text-[#B8934A] font-medium"
                            : "border-[#EAE5DC] text-[#5C5852] hover:border-[#262523]"
                        }`}
                      >
                        {chip}
                      </button>
                    )
                  )}
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="py-14 text-center">
                    <p className="text-sm font-medium text-[#262523] mb-1">
                      {orders.length === 0
                        ? "You haven't placed any orders yet"
                        : "No matching orders found"}
                    </p>
                    <p className="text-xs text-[#6E685F] mb-6">
                      Explore CELESTE beauty essentials to begin your ritual.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate?.("shop")}
                      className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-6 py-3 hover:bg-[#3A3835] transition cursor-pointer"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredOrders.map((order, i) => {
                      const status = order.status || "Processing";
                      const isCancelled = status.toLowerCase() === "cancelled";
                      const isDelivered = status.toLowerCase() === "delivered";
                      const isCancellable = ["processing", "packed"].includes(
                        status.toLowerCase()
                      );

                      return (
                        <div
                          key={order.invoiceNumber || i}
                          className="border border-[#EAE5DC] bg-[#FAF8F5] p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EAE5DC] text-xs">
                            <div>
                              <span className="font-semibold text-[#262523]">
                                {order.invoiceNumber}
                              </span>
                              <span className="text-[#9E9890] ml-3">
                                {order.date || "Recent Order"}
                              </span>
                            </div>
                            <span
                              className={`px-2.5 py-1 text-[10px] uppercase tracking-widest font-semibold ${
                                isCancelled
                                  ? "bg-rose-50 text-rose-700"
                                  : isDelivered
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-[#B8934A]/15 text-[#8A6A2B]"
                              }`}
                            >
                              {status}
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            {order.items?.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex flex-wrap items-center justify-between gap-3 text-xs"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-12 h-14 object-cover border border-[#EAE5DC] shrink-0"
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <p className="font-medium text-[#262523] truncate">
                                      {item.name}
                                    </p>
                                    <p className="text-[#6E685F]">
                                      Size: {item.selectedSize || "Standard"} •
                                      Qty: {item.quantity}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                  {isDelivered && (
                                    <button
                                      type="button"
                                      onClick={() => onReviewProduct?.(item)}
                                      className="border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white px-2.5 py-1 text-[10px] uppercase tracking-widest transition cursor-pointer"
                                    >
                                      Write a Review
                                    </button>
                                  )}
                                  <span className="font-medium text-[#262523]">
                                    ₹
                                    {(
                                      (item.priceValue || 0) *
                                      (item.quantity || 1)
                                    ).toLocaleString("en-IN")}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#EAE5DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <span className="text-[#6E685F]">
                              Total Paid ({order.paymentMethod || "Online"}):{" "}
                              <strong className="text-[#262523]">
                                ₹{(order.total || 0).toLocaleString("en-IN")}
                              </strong>
                            </span>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedOrder(order)}
                                className="border border-[#262523] text-[#262523] hover:bg-[#262523] hover:text-white px-3 py-1.5 text-[10px] uppercase tracking-widest transition cursor-pointer"
                              >
                                View Details &amp; Timeline
                              </button>
                              {isCancellable && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateOrderStatus(
                                      order.invoiceNumber,
                                      "Cancelled"
                                    )
                                  }
                                  className="border border-rose-500 text-rose-600 hover:bg-rose-600 hover:text-white px-3 py-1.5 text-[10px] uppercase tracking-widest transition cursor-pointer"
                                >
                                  Cancel Order
                                </button>
                              )}
                              {isDelivered && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateOrderStatus(
                                      order.invoiceNumber,
                                      "Return Requested"
                                    )
                                  }
                                  className="border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white px-3 py-1.5 text-[10px] uppercase tracking-widest transition cursor-pointer"
                                >
                                  Request Return
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  onBuyAgain && order.items?.[0]
                                    ? onBuyAgain(order.items[0])
                                    : onNavigate?.("shop")
                                }
                                className="bg-[#262523] text-white hover:bg-[#3A3835] px-3 py-1.5 text-[10px] uppercase tracking-widest transition cursor-pointer"
                              >
                                Buy Again
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 3. COUPONS */}
            {activeSection === "coupons" && (
              <div>
                <div className="flex flex-wrap items-center gap-2 border-b border-[#EAE5DC] pb-4 mb-6">
                  <span className="text-xs font-medium text-[#6E685F] mr-2">
                    Sort by:
                  </span>
                  {["Trending", "Discount", "Expiring Soon", "All"].map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setCouponFilter(tab)}
                        className={`px-4 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                          couponFilter === tab
                            ? "border-[#B8934A] text-[#B8934A] font-medium bg-[#FAF8F5]"
                            : "border-[#EAE5DC] text-[#5C5852] hover:border-[#262523]"
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredCoupons.map((coupon) => {
                    const isUsed = usedCouponCodes.has(coupon.code);
                    const isExpired = coupon.expiryIso < todayIso;

                    return (
                      <div
                        key={coupon.code}
                        className={`border border-[#EAE5DC] bg-[#FAF8F5] p-4 flex gap-4 items-center relative ${
                          isUsed || isExpired ? "opacity-70" : ""
                        }`}
                      >
                        {(isUsed || isExpired) && (
                          <span className="absolute top-2.5 right-2.5 text-[9px] uppercase tracking-widest px-2 py-0.5 bg-[#262523] text-white">
                            {isUsed ? "Used" : "Expired"}
                          </span>
                        )}
                        <div className="w-20 h-20 bg-white border border-[#EAE5DC] flex items-center justify-center shrink-0 p-2">
                          <span className="font-serif text-lg text-[#B8934A] text-center leading-tight">
                            {coupon.discountPct}%
                            <br />
                            <span className="text-[10px] font-sans uppercase tracking-widest text-[#262523]">
                              OFF
                            </span>
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#262523]">
                            {coupon.title}
                          </p>
                          <p className="text-[11px] text-[#6E685F] mb-2">
                            {coupon.minSpend}
                          </p>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[11px] font-mono bg-white border border-dashed border-[#B8934A] px-2 py-0.5 text-[#262523]">
                              {coupon.code}
                            </span>
                            {!isUsed && !isExpired && (
                              <button
                                type="button"
                                onClick={() => handleCopyCoupon(coupon.code)}
                                className="text-[10px] uppercase tracking-widest text-[#B8934A] hover:underline cursor-pointer"
                              >
                                {copiedCode === coupon.code ? "Copied!" : "Copy"}
                              </button>
                            )}
                          </div>
                          <p className="text-[10px] text-[#9E9890]">
                            Expiry: {coupon.expiry}
                          </p>
                          <button
                            type="button"
                            onClick={() => onNavigate?.("shop")}
                            className="mt-2 text-[11px] font-medium text-[#B8934A] hover:underline cursor-pointer"
                          >
                            View Products ›
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. PROFILE DETAILS, EDIT DETAILS & CHANGE / FORGOT PASSWORD */}
            {activeSection === "profile" && (
              <div>
                <h2 className="font-serif text-xl text-[#262523] border-b border-[#EAE5DC] pb-4 mb-6">
                  {isEditingProfile ? "Edit Details" : "Profile Details"}
                </h2>

                {profileSavedMsg && (
                  <div className="mb-5 p-3 bg-[#F2EDE6] border border-[#B8934A]/50 text-xs text-[#262523]">
                    {profileSavedMsg}
                  </div>
                )}

                {!isEditingProfile ? (
                  <div>
                    <div className="divide-y divide-[#EAE5DC] text-xs max-w-lg mb-8">
                      {[
                        ["Full Name", user?.name],
                        ["Mobile Number", user?.mobile],
                        ["Email ID", user?.email],
                        ["Gender", user?.gender],
                        ["Date of Birth", user?.birthday],
                        ["Location", user?.location],
                        ["Alternate Mobile", user?.altMobile],
                        ["Hint Name", user?.hintName],
                      ].map(([label, val]) => (
                        <div
                          key={label}
                          className="py-3.5 grid grid-cols-2 gap-4"
                        >
                          <span className="text-[#6E685F]">{label}</span>
                          <span className="text-[#262523] font-medium break-words">
                            {val || "- not added -"}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(true)}
                      className="w-full sm:w-64 bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-[0.2em] py-3.5 transition cursor-pointer"
                    >
                      Edit Profile
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSaveProfile}
                    className="space-y-4 max-w-2xl"
                  >
                    {/* Mobile Number Box with Verified Tick & CHANGE Button */}
                    <div className="border border-[#D4D5D9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-[#94969F] mb-1">
                          Mobile Number*
                        </p>
                        {isEditingMobile ? (
                          <input
                            type="tel"
                            required
                            autoFocus
                            value={profileForm.mobile}
                            onChange={(e) =>
                              setProfileForm({
                                ...profileForm,
                                mobile: e.target.value,
                              })
                            }
                            placeholder="Enter mobile number"
                            className="w-full border border-[#D4D5D9] px-3 py-1.5 text-sm text-[#282C3F] focus:outline-none focus:border-[#282C3F]"
                          />
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-[#282C3F]">
                              {profileForm.mobile || "- not added -"}
                            </span>
                            {profileForm.mobile && (
                              <span
                                title="Verified"
                                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#03A685] text-white text-[10px] font-bold shrink-0"
                              >
                                ✓
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEditingMobile((prev) => !prev)}
                        className="border border-[#D4D5D9] hover:border-[#282C3F] text-[#282C3F] text-xs font-bold uppercase tracking-wider px-8 sm:px-14 py-2.5 transition cursor-pointer shrink-0"
                      >
                        {isEditingMobile ? "DONE" : "CHANGE"}
                      </button>
                    </div>

                    {/* Email Box with CHANGE Button */}
                    <div className="border border-[#D4D5D9] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-[#94969F] mb-1">Email</p>
                        {isEditingEmail ? (
                          <input
                            type="email"
                            required
                            autoFocus
                            value={profileForm.email}
                            onChange={(e) =>
                              setProfileForm({
                                ...profileForm,
                                email: e.target.value,
                              })
                            }
                            placeholder="Enter email address"
                            className="w-full border border-[#D4D5D9] px-3 py-1.5 text-sm text-[#282C3F] focus:outline-none focus:border-[#282C3F]"
                          />
                        ) : (
                          <span className="text-sm font-medium text-[#282C3F] break-all">
                            {profileForm.email || "- not added -"}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEditingEmail((prev) => !prev)}
                        className="border border-[#D4D5D9] hover:border-[#282C3F] text-[#282C3F] text-xs font-bold uppercase tracking-wider px-8 sm:px-14 py-2.5 transition cursor-pointer shrink-0"
                      >
                        {isEditingEmail ? "DONE" : "CHANGE"}
                      </button>
                    </div>

                    {/* Full Name Floating-Label Input */}
                    <div className="relative pt-2">
                      <label className="absolute top-0 left-3 bg-white px-1 text-[11px] text-[#94969F]">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) =>
                          setProfileForm({
                            ...profileForm,
                            name: e.target.value,
                          })
                        }
                        className="w-full border border-[#D4D5D9] px-4 py-3 text-sm text-[#282C3F] bg-white focus:outline-none focus:border-[#282C3F]"
                      />
                    </div>

                    {/* Male / Female Split Toggle */}
                    <div className="grid grid-cols-2 border border-[#D4D5D9] bg-white">
                      {["Male", "Female"].map((g, idx) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() =>
                            setProfileForm({ ...profileForm, gender: g })
                          }
                          className={`py-3 text-sm transition cursor-pointer ${
                            idx === 0 ? "border-r border-[#D4D5D9]" : ""
                          } ${
                            profileForm.gender === g
                              ? "bg-[#262523] text-white font-medium"
                              : "bg-white text-[#535766] hover:bg-[#FAF8F5]"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>

                    {/* Birthday Calendar Picker (saves as dd/mm/yyyy) */}
                    <div className="relative pt-2">
                      <label className="absolute top-0 left-3 bg-white px-1 text-[11px] text-[#94969F] z-10">
                        Birthday
                      </label>
                      <input
                        type="date"
                        max={new Date().toISOString().split("T")[0]}
                        value={
                          profileForm.birthday &&
                          profileForm.birthday.includes("/")
                            ? profileForm.birthday
                                .split("/")
                                .reverse()
                                .join("-")
                            : profileForm.birthday || ""
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          const formatted = val
                            ? val.split("-").reverse().join("/")
                            : "";
                          setProfileForm({
                            ...profileForm,
                            birthday: formatted,
                          });
                        }}
                        className="w-full border border-[#D4D5D9] px-4 py-3 text-sm text-[#282C3F] bg-white focus:outline-none focus:border-[#282C3F] cursor-pointer"
                      />
                    </div>

                    {/* Alternate mobile details */}
                    <div className="pt-2">
                      <p className="text-xs font-bold text-[#282C3F] mb-3">
                        Alternate mobile details
                      </p>
                      <div className="flex items-center border border-[#D4D5D9] bg-white px-4 py-3 mb-4 focus-within:border-[#282C3F]">
                        <span className="text-xs text-[#94969F] pr-3 border-r border-[#D4D5D9] shrink-0">
                          +91
                        </span>
                        <input
                          type="tel"
                          placeholder="Mobile Number"
                          value={profileForm.altMobile}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              altMobile: e.target.value,
                            })
                          }
                          className="flex-1 pl-3 text-sm text-[#282C3F] placeholder-[#94969F] bg-white focus:outline-none"
                        />
                      </div>

                      <input
                        type="text"
                        placeholder="Hint name"
                        value={profileForm.hintName}
                        onChange={(e) =>
                          setProfileForm({
                            ...profileForm,
                            hintName: e.target.value,
                          })
                        }
                        className="w-full border border-[#D4D5D9] px-4 py-3 text-sm text-[#282C3F] placeholder-[#94969F] bg-white focus:outline-none focus:border-[#282C3F]"
                      />
                    </div>

                    {/* Full-Width SAVE DETAILS Button (CELESTE Dark Charcoal) */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-[#262523] hover:bg-[#3A3835] text-white text-xs font-bold uppercase tracking-wider py-3.5 transition cursor-pointer"
                      >
                        SAVE DETAILS
                      </button>
                    </div>
                  </form>
                )}

                {/* Change / Forgot Password */}
                <div className="mt-10 pt-8 border-t border-[#EAE5DC] max-w-lg">
                  <h3 className="font-serif text-lg text-[#262523] mb-1">
                    Change Password
                  </h3>
                  <p className="text-xs text-[#6E685F] mb-4">
                    Update your password or use Forgot Password to verify via
                    Email, SMS, or WhatsApp.
                  </p>

                  {passwordStatus && (
                    <div
                      className={`mb-4 p-3 text-xs border ${
                        passwordStatus.type === "success"
                          ? "bg-[#F2EDE6] border-[#B8934A]/50 text-[#262523]"
                          : "bg-rose-50 border-rose-200 text-rose-700"
                      }`}
                    >
                      {passwordStatus.text}
                    </div>
                  )}

                  <form onSubmit={handleChangePassword} className="space-y-3">
                    <input
                      type="password"
                      placeholder="Current Password"
                      value={passwordForm.currentPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          currentPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5] focus:outline-none focus:border-[#262523]"
                    />
                    <input
                      type="password"
                      placeholder="New Password (min 6 characters)"
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          newPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5] focus:outline-none focus:border-[#262523]"
                    />
                    <input
                      type="password"
                      placeholder="Confirm New Password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5] focus:outline-none focus:border-[#262523]"
                    />

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        type="submit"
                        className="w-full sm:w-auto border border-[#262523] bg-[#262523] text-white hover:bg-[#3A3835] text-[11px] uppercase tracking-widest px-6 py-2.5 transition cursor-pointer"
                      >
                        Update Password
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowForgotFlow((prev) => !prev);
                          setForgotStep(1);
                          setForgotChannel("email");
                          setForgotTarget(user?.email || "");
                          setForgotStatus(null);
                        }}
                        className="w-full sm:w-auto border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white text-[11px] uppercase tracking-widest px-6 py-2.5 transition cursor-pointer"
                      >
                        {showForgotFlow
                          ? "Close Forgot Password"
                          : "Forgot Password?"}
                      </button>
                    </div>
                  </form>

                  {/* Inline Forgot Password Flow (Demo OTP: Email / SMS / WhatsApp) */}
                  {showForgotFlow && (
                    <div className="mt-6 border border-[#EAE5DC] bg-[#FAF8F5] p-5">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#262523] mb-1">
                        Forgot Password
                      </p>
                      <p className="text-[11px] text-[#6E685F] mb-4">
                        Verify your identity using a 6-digit demo code via
                        Email, SMS, or WhatsApp.
                      </p>

                      {forgotStatus && (
                        <div
                          className={`mb-4 p-3 text-xs border ${
                            forgotStatus.type === "success"
                              ? "bg-[#F2EDE6] border-[#B8934A]/50 text-[#262523]"
                              : "bg-rose-50 border-rose-200 text-rose-700"
                          }`}
                        >
                          {forgotStatus.text}
                        </div>
                      )}

                      {forgotStep === 1 && (
                        <form
                          onSubmit={handleSendForgotOtp}
                          className="space-y-3"
                        >
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { id: "email", label: "Email" },
                              { id: "sms", label: "SMS" },
                              { id: "whatsapp", label: "WhatsApp" },
                            ].map((ch) => (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => handleChannelChange(ch.id)}
                                className={`py-2 text-[11px] uppercase tracking-wider border transition cursor-pointer ${
                                  forgotChannel === ch.id
                                    ? "bg-[#262523] text-white border-[#262523]"
                                    : "bg-white text-[#5C5852] border-[#EAE5DC] hover:border-[#262523]"
                                }`}
                              >
                                {ch.label}
                              </button>
                            ))}
                          </div>

                          <input
                            type={forgotChannel === "email" ? "email" : "tel"}
                            required
                            placeholder={
                              forgotChannel === "email"
                                ? "Enter your registered email"
                                : `Enter your ${
                                    forgotChannel === "sms" ? "SMS" : "WhatsApp"
                                  } mobile number`
                            }
                            value={forgotTarget}
                            onChange={(e) => setForgotTarget(e.target.value)}
                            className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-white focus:outline-none focus:border-[#262523]"
                          />

                          <button
                            type="submit"
                            className="w-full bg-[#B8934A] hover:bg-[#9F7B38] text-white text-[11px] uppercase tracking-widest py-2.5 transition cursor-pointer"
                          >
                            Send Code via{" "}
                            {forgotChannel === "sms" ? "SMS" : forgotChannel}
                          </button>
                        </form>
                      )}

                      {forgotStep === 2 && (
                        <form
                          onSubmit={handleVerifyForgotOtp}
                          className="space-y-3"
                        >
                          <input
                            type="text"
                            maxLength={6}
                            required
                            placeholder="Enter 6-digit verification code"
                            value={enteredOtp}
                            onChange={(e) =>
                              setEnteredOtp(e.target.value.replace(/\D/g, ""))
                            }
                            className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-white tracking-[0.3em] text-center focus:outline-none focus:border-[#262523]"
                          />
                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              type="submit"
                              className="flex-1 bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-widest py-2.5 transition cursor-pointer"
                            >
                              Verify Code
                            </button>
                            <button
                              type="button"
                              onClick={handleSendForgotOtp}
                              className="border border-[#EAE5DC] bg-white text-[#5C5852] hover:text-[#262523] text-[11px] uppercase tracking-widest px-4 py-2.5 transition cursor-pointer"
                            >
                              Resend
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setForgotStep(1);
                              setForgotStatus(null);
                            }}
                            className="text-[11px] text-[#B8934A] hover:underline cursor-pointer"
                          >
                            ← Change Email / SMS / WhatsApp
                          </button>
                        </form>
                      )}

                      {forgotStep === 3 && (
                        <form
                          onSubmit={handleSaveForgotPassword}
                          className="space-y-3"
                        >
                          <input
                            type="password"
                            required
                            placeholder="New Password (min 6 characters)"
                            value={forgotNewPassword}
                            onChange={(e) =>
                              setForgotNewPassword(e.target.value)
                            }
                            className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-white focus:outline-none focus:border-[#262523]"
                          />
                          <input
                            type="password"
                            required
                            placeholder="Confirm New Password"
                            value={forgotConfirmPassword}
                            onChange={(e) =>
                              setForgotConfirmPassword(e.target.value)
                            }
                            className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-white focus:outline-none focus:border-[#262523]"
                          />
                          <button
                            type="submit"
                            className="w-full bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-widest py-2.5 transition cursor-pointer"
                          >
                            Save New Password
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. SAVED CARDS */}
            {activeSection === "cards" && (
              <div>
                <h2 className="font-serif text-xl text-[#262523] border-b border-[#EAE5DC] pb-4 mb-6">
                  Saved Cards
                </h2>

                {savedCards.length === 0 && !showCardForm ? (
                  <div className="py-12 text-center">
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#262523] mb-2">
                      Save your credit/debit cards during payment
                    </p>
                    <p className="text-xs text-[#6E685F] max-w-sm mx-auto mb-6">
                      It&apos;s convenient to pay with saved cards. Your card
                      details are encrypted and securely stored.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowCardForm(true)}
                      className="border border-[#262523] text-[#262523] hover:bg-[#262523] hover:text-white text-[11px] uppercase tracking-widest px-6 py-2.5 transition cursor-pointer"
                    >
                      + Add New Card
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedCards.map((card) => (
                      <div
                        key={card.id}
                        className="border border-[#EAE5DC] bg-[#FAF8F5] p-4 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#262523]">
                            •••• •••• •••• {card.last4}
                          </p>
                          <p className="text-[11px] text-[#6E685F]">
                            {card.holderName} • Exp {card.expiry}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSavedCards((prev) =>
                              prev.filter((c) => c.id !== card.id)
                            )
                          }
                          className="text-[10px] uppercase tracking-widest text-rose-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    {!showCardForm && (
                      <button
                        type="button"
                        onClick={() => setShowCardForm(true)}
                        className="border border-[#262523] text-[11px] uppercase tracking-widest px-5 py-2.5 cursor-pointer"
                      >
                        + Add Another Card
                      </button>
                    )}
                  </div>
                )}

                {showCardForm && (
                  <form
                    onSubmit={handleAddCard}
                    className="mt-6 max-w-sm space-y-3 border-t border-[#EAE5DC] pt-5"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Cardholder Name"
                      value={cardForm.holderName}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, holderName: e.target.value })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Card Number (last 4 stored)"
                      value={cardForm.number}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, number: e.target.value })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Expiry (MM/YY)"
                      value={cardForm.expiry}
                      onChange={(e) =>
                        setCardForm({ ...cardForm, expiry: e.target.value })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-5 py-2.5 cursor-pointer"
                      >
                        Save Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCardForm(false)}
                        className="border border-[#EAE5DC] text-[11px] uppercase tracking-widest px-5 py-2.5 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* 6. SAVED UPI */}
            {activeSection === "upi" && (
              <div>
                <h2 className="font-serif text-xl text-[#262523] border-b border-[#EAE5DC] pb-4 mb-6">
                  Saved UPI
                </h2>

                {savedUpis.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#262523] mb-1">
                      Save your UPI ID while doing a payment
                    </p>
                    <p className="text-xs text-[#6E685F] mb-6">
                      It&apos;s convenient to pay with saved UPI IDs.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    {savedUpis.map((upi) => (
                      <div
                        key={upi}
                        className="border border-[#EAE5DC] bg-[#FAF8F5] px-4 py-3 flex items-center justify-between text-xs"
                      >
                        <span className="font-medium text-[#262523] break-all">
                          {upi}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSavedUpis((prev) =>
                              prev.filter((u) => u !== upi)
                            )
                          }
                          className="text-[10px] uppercase tracking-widest text-rose-600 hover:underline cursor-pointer shrink-0 ml-3"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={handleAddUpi}
                  className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
                >
                  <input
                    type="text"
                    placeholder="Enter UPI ID (e.g., drishti@okaxis)"
                    value={newUpi}
                    onChange={(e) => {
                      setNewUpi(e.target.value);
                      if (upiError) setUpiError("");
                    }}
                    className="flex-1 border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5] focus:outline-none focus:border-[#262523]"
                  />
                  <button
                    type="submit"
                    className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-5 py-2.5 cursor-pointer"
                  >
                    Save UPI
                  </button>
                </form>
                {upiError && (
                  <p className="text-xs text-rose-600 text-center mt-2">
                    {upiError}
                  </p>
                )}
              </div>
            )}

            {/* 7. SAVED ADDRESSES */}
            {activeSection === "addresses" && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE5DC] pb-4 mb-6">
                  <h2 className="font-serif text-xl text-[#262523]">
                    Saved Addresses
                  </h2>
                  {addresses.length > 0 && !showAddressForm && (
                    <button
                      type="button"
                      onClick={() => {
                        resetAddressForm();
                        setShowAddressForm(true);
                      }}
                      className="border border-[#262523] text-[10px] uppercase tracking-widest px-4 py-2 hover:bg-[#262523] hover:text-white transition cursor-pointer"
                    >
                      + Add New Address
                    </button>
                  )}
                </div>

                {addresses.length === 0 && !showAddressForm ? (
                  <div className="py-12 text-center">
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#262523] mb-1">
                      Save your addresses now
                    </p>
                    <p className="text-xs text-[#6E685F] mb-6">
                      Add your home and office addresses and enjoy faster
                      checkout.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        resetAddressForm();
                        setShowAddressForm(true);
                      }}
                      className="border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white text-[11px] uppercase tracking-widest px-6 py-2.5 transition cursor-pointer"
                    >
                      + Add New Address
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {addresses.map((addr, index) => (
                      <div
                        key={addr.id || index}
                        className="border border-[#EAE5DC] bg-[#FAF8F5] p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-[#262523]">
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
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleEditAddress(addr, index)}
                              className="text-[10px] uppercase tracking-widest text-[#262523] hover:text-[#B8934A] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAddress(addr.id)}
                              className="text-[10px] uppercase tracking-widest text-rose-600 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-[#5C5852] leading-relaxed">
                          {addr.address}, {addr.city}, {addr.state} -{" "}
                          {addr.pincode}
                        </p>
                        <p className="text-xs text-[#6E685F] mt-1">
                          Mobile: {addr.phone}
                        </p>
                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() => handleSetDefaultAddress(addr.id)}
                            className="mt-3 text-[10px] uppercase tracking-widest text-[#B8934A] hover:underline cursor-pointer"
                          >
                            Set as Default
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {showAddressForm && (
                  <form
                    id="address-form-section"
                    onSubmit={handleSaveAddress}
                    className="mt-6 space-y-3 border-t border-[#EAE5DC] pt-5 max-w-lg scroll-mt-24"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#262523] mb-1">
                      {editingAddressId ? "Edit Address" : "Add New Address"}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={addressForm.fullName}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            fullName: e.target.value,
                          })
                        }
                        className="border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Mobile Number"
                        value={addressForm.phone}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            phone: e.target.value,
                          })
                        }
                        className="border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                      />
                    </div>
                    <textarea
                      required
                      rows="2"
                      placeholder="House No, Building, Street, Area"
                      value={addressForm.address}
                      onChange={(e) =>
                        setAddressForm({
                          ...addressForm,
                          address: e.target.value,
                        })
                      }
                      className="w-full border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5] resize-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="City"
                        value={addressForm.city}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            city: e.target.value,
                          })
                        }
                        className="border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="State"
                        value={addressForm.state}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            state: e.target.value,
                          })
                        }
                        className="border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Pincode"
                        value={addressForm.pincode}
                        onChange={(e) =>
                          setAddressForm({
                            ...addressForm,
                            pincode: e.target.value,
                          })
                        }
                        className="border border-[#EAE5DC] px-4 py-2.5 text-xs bg-[#FAF8F5]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      {["Home", "Work"].map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() =>
                            setAddressForm({ ...addressForm, label: lbl })
                          }
                          className={`px-4 py-1.5 border rounded-full cursor-pointer ${
                            addressForm.label === lbl
                              ? "border-[#262523] bg-[#262523] text-white"
                              : "border-[#EAE5DC] text-[#5C5852]"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                      <label className="flex items-center gap-2 text-xs text-[#5C5852] sm:ml-auto">
                        <input
                          type="checkbox"
                          checked={addressForm.isDefault}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              isDefault: e.target.checked,
                            })
                          }
                        />
                        Make default
                      </label>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 pt-2">
                      <button
                        type="submit"
                        className="bg-[#262523] text-white text-[11px] uppercase tracking-widest px-6 py-2.5 cursor-pointer"
                      >
                        {editingAddressId ? "Update Address" : "Save Address"}
                      </button>
                      <button
                        type="button"
                        onClick={resetAddressForm}
                        className="border border-[#EAE5DC] text-[11px] uppercase tracking-widest px-6 py-2.5 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* 8. DELETE ACCOUNT */}
            {activeSection === "delete" && (
              <div>
                <h2 className="font-serif text-xl text-[#262523] border-b border-[#EAE5DC] pb-4 mb-6">
                  Delete Account
                </h2>

                <div className="mb-6">
                  <p className="font-serif text-2xl text-[#262523] mb-1">
                    {user?.name}, Is this goodbye?
                  </p>
                  <p className="text-xs text-[#6E685F]">
                    Are you sure you don&apos;t want to reconsider?
                  </p>
                </div>

                <div className="border border-[#E6D6D3] bg-[#FAF8F5] p-5 sm:p-6 mb-6 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-center text-[#262523]">
                    We will be sad to see you go!
                  </p>
                  <div className="border-t border-[#EAE5DC] pt-4">
                    <p className="text-xs font-semibold text-[#262523] mb-1">
                      You&apos;ll lose your benefits
                    </p>
                    <p className="text-xs text-[#6E685F]">
                      Your saved addresses, coupons, wishlist, and CELESTE
                      Circle rewards will be permanently removed.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#EAE5DC] pt-4 text-xs">
                    <div>
                      <p className="font-semibold text-[#262523] mb-1">
                        Your order history will get deleted
                      </p>
                      <p className="text-[#6E685F]">
                        Any pending orders, exchanges, or returns will no longer
                        be accessible via your account.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#262523] mb-1">
                        Welcome offers won&apos;t repeat
                      </p>
                      <p className="text-[#6E685F]">
                        First-order perks cannot be claimed again by recreating
                        an account with the same email or mobile number.
                      </p>
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-xs text-[#262523] mb-6 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeDelete}
                    onChange={(e) => setAgreeDelete(e.target.checked)}
                  />
                  <span>I agree to all the terms and conditions *</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={!agreeDelete}
                    onClick={() => onDeleteAccount?.(user)}
                    className={`py-3 text-[11px] uppercase tracking-[0.2em] border transition ${
                      agreeDelete
                        ? "border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white cursor-pointer"
                        : "border-[#EAE5DC] text-[#B0AAA0] cursor-not-allowed"
                    }`}
                  >
                    Delete Anyway
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection("overview")}
                    className="bg-[#262523] hover:bg-[#3A3835] text-white py-3 text-[11px] uppercase tracking-[0.2em] transition cursor-pointer"
                  >
                    Keep Account
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Order Details & Visual Progress Timeline Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E6E0D6] max-w-xl w-full p-6 sm:p-8 relative shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-5 text-xs uppercase tracking-widest text-[#7A746B] hover:text-[#262523] cursor-pointer"
            >
              Close ✕
            </button>

            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B8934A] font-medium mb-1">
              Order Details
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-[#262523] mb-1">
              {selectedOrder.invoiceNumber}
            </h3>
            <p className="text-xs text-[#6E685F] mb-6">
              Placed on {selectedOrder.date || "Recent Order"} • Status:{" "}
              <strong className="text-[#262523]">
                {selectedOrder.status || "Processing"}
              </strong>
            </p>

            {(selectedOrder.status || "").toLowerCase() !== "cancelled" && (
              <div className="mb-6">
                <div className="grid grid-cols-4 gap-2 text-center">
                  {TIMELINE_STEPS.map((step, idx) => {
                    const activeIdx = getTimelineIndex(selectedOrder.status);
                    const isDone = idx <= activeIdx;
                    return (
                      <div key={step} className="flex flex-col items-center">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold mb-1.5 ${
                            isDone
                              ? "bg-[#B8934A] text-white"
                              : "bg-[#EAE5DC] text-[#7A746B]"
                          }`}
                        >
                          {isDone ? "✓" : idx + 1}
                        </div>
                        <span
                          className={`text-[10px] leading-tight ${
                            isDone
                              ? "text-[#262523] font-medium"
                              : "text-[#9E9890]"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="border-t border-b border-[#EAE5DC] py-4 space-y-3 mb-5">
              {selectedOrder.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-13 object-cover border border-[#EAE5DC] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-[#262523] truncate">
                        {item.name}
                      </p>
                      <p className="text-[#6E685F]">
                        {item.selectedSize || "Standard"} • Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {(selectedOrder.status || "").toLowerCase() ===
                      "delivered" && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedOrder(null);
                          onReviewProduct?.(item);
                        }}
                        className="border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white px-2.5 py-1 text-[10px] uppercase tracking-widest transition cursor-pointer"
                      >
                        Write a Review
                      </button>
                    )}
                    <span className="font-medium">
                      ₹
                      {(
                        (item.priceValue || 0) * (item.quantity || 1)
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs mb-6">
              <span className="text-[#6E685F]">
                Payment: {selectedOrder.paymentMethod || "Online"}
              </span>
              <span className="text-sm font-semibold text-[#262523]">
                Total: ₹{(selectedOrder.total || 0).toLocaleString("en-IN")}
              </span>
            </div>

            {/* Demo Status Selector */}
            <div className="mb-5 p-3.5 bg-white border border-dashed border-[#B8934A]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-widest text-[#8A6A2B] font-semibold">
                Demo Status Control
              </span>
              <select
                value={selectedOrder.status || "Processing"}
                onChange={(e) =>
                  updateOrderStatus(selectedOrder.invoiceNumber, e.target.value)
                }
                className="border border-[#EAE5DC] bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#262523] focus:outline-none focus:border-[#262523] cursor-pointer"
              >
                <option value="Processing">Processing</option>
                <option value="Packed">Packed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              {["processing", "packed", "shipped", "out for delivery"].includes(
                (selectedOrder.status || "processing").toLowerCase()
              ) && (
                <button
                  type="button"
                  onClick={() =>
                    updateOrderStatus(selectedOrder.invoiceNumber, "Delivered")
                  }
                  className="border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white px-4 py-2 text-[10px] uppercase tracking-widest transition cursor-pointer"
                >
                  Mark as Delivered (Demo)
                </button>
              )}
              {["processing", "packed"].includes(
                (selectedOrder.status || "processing").toLowerCase()
              ) && (
                <button
                  type="button"
                  onClick={() =>
                    updateOrderStatus(selectedOrder.invoiceNumber, "Cancelled")
                  }
                  className="border border-rose-500 text-rose-600 hover:bg-rose-600 hover:text-white px-4 py-2 text-[10px] uppercase tracking-widest transition cursor-pointer"
                >
                  Cancel Order
                </button>
              )}
              {(selectedOrder.status || "").toLowerCase() === "delivered" && (
                <button
                  type="button"
                  onClick={() =>
                    updateOrderStatus(
                      selectedOrder.invoiceNumber,
                      "Return Requested"
                    )
                  }
                  className="border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white px-4 py-2 text-[10px] uppercase tracking-widest transition cursor-pointer"
                >
                  Request Return
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSelectedOrder(null);
                  if (onBuyAgain && selectedOrder.items?.[0]) {
                    onBuyAgain(selectedOrder.items[0]);
                  } else {
                    onNavigate?.("shop");
                  }
                }}
                className="bg-[#262523] text-white hover:bg-[#3A3835] px-4 py-2 text-[10px] uppercase tracking-widest transition cursor-pointer"
              >
                Buy Again
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}