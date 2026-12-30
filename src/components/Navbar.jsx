import { useState, useEffect, useRef } from "react";

export default function Navbar({
  cartCount = 0,
  wishlistCount = 0,
  user = null,
  activePage = "home",
  onNavigate,
  onLogout,
  onBackFromProduct,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  // Close menus whenever the active page changes
  useEffect(() => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
  }, [activePage]);

  // Close dropdown when clicking/tapping outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const handleNavClick = (page) => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    if (onNavigate) onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#EAE5DF]">
      {/* Mobile-Only Header for Product Details Page (← PRODUCT DETAILS 👜) */}
      {activePage === "product" ? (
        <div className="md:hidden px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              onBackFromProduct ? onBackFromProduct() : handleNavClick("shop")
            }
            aria-label="Back to shop"
            className="p-1.5 text-[#262523] cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#262523]">
            Product Details
          </span>

          <div className="flex items-center space-x-2.5">
            <button
              type="button"
              onClick={() => handleNavClick("wishlist")}
              aria-label="Wishlist"
              className="relative flex items-center p-1 text-[#262523] cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill={wishlistCount > 0 ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="ml-1 text-[10px] bg-[#B8934A] text-white w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("cart")}
              aria-label="Cart"
              className="relative flex items-center p-1 text-[#262523] cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="ml-1 text-[10px] bg-[#262523] text-white w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Main Navbar */}
      <div
        className={`${
          activePage === "product" ? "hidden md:flex" : "flex"
        } max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 items-center justify-between`}
      >
        {/* Left: Hamburger Menu on Mobile */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-1.5 text-[#262523] cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center cursor-pointer group shrink-0"
        >
          <img
            src="/celeste-logo.png"
            alt="CELESTE — Beauty Beyond the Ordinary"
            className="h-20 md:h-[130px] w-auto object-contain group-hover:opacity-85 transition"
          />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest text-[#5C5852]">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className={`uppercase tracking-widest transition pb-0.5 cursor-pointer ${
              activePage === "home"
                ? "text-[#262523] font-medium border-b border-[#262523]"
                : "hover:text-[#262523]"
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("shop")}
            className={`uppercase tracking-widest transition pb-0.5 cursor-pointer ${
              activePage === "shop" || activePage === "product"
                ? "text-[#262523] font-medium border-b border-[#262523]"
                : "hover:text-[#262523]"
            }`}
          >
            Shop
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("about")}
            className={`uppercase tracking-widest transition pb-0.5 cursor-pointer ${
              activePage === "about"
                ? "text-[#262523] font-medium border-b border-[#262523]"
                : "hover:text-[#262523]"
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className={`uppercase tracking-widest transition pb-0.5 cursor-pointer ${
              activePage === "contact"
                ? "text-[#262523] font-medium border-b border-[#262523]"
                : "hover:text-[#262523]"
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-3.5 md:space-x-5 text-[#262523]">
          <button
            type="button"
            onClick={() => handleNavClick("search")}
            aria-label="Search"
            className="inline-flex hover:opacity-70 transition cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          {/* Account Button + Dropdown (Mobile, Tablets, Smart Displays & Desktop) */}
          <div
            ref={profileRef}
            className="relative block py-3 -my-3"
            onMouseEnter={() => {
              // Only auto-open on hover for real mouse pointers (prevents tablet tap glitch)
              if (
                window.matchMedia("(hover: hover) and (pointer: fine)").matches
              ) {
                setProfileMenuOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (
                window.matchMedia("(hover: hover) and (pointer: fine)").matches
              ) {
                setProfileMenuOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              aria-label={user ? `Account (${user.name})` : "Sign In"}
              className={`inline-flex items-center gap-1.5 hover:opacity-70 transition cursor-pointer ${
                activePage === "login" || profileMenuOpen ? "text-[#B8934A]" : ""
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
              {user && (
                <span className="hidden sm:inline text-[11px] uppercase tracking-wider font-medium max-w-[90px] truncate">
                  {user.name.split(" ")[0]}
                </span>
              )}
            </button>

            {/* Dropdown Panel (floats over Hero banner) */}
            {profileMenuOpen && (
              <div className="absolute right-0 top-full w-60 max-w-[85vw] bg-white border border-[#EAE5DC] shadow-xl z-[9999] border-t-2 border-t-[#B8934A]">
                {user ? (
                  <div className="py-3">
                    {/* Clickable Name → opens Profile & Password directly */}
                    <button
                      type="button"
                      onClick={() => handleNavClick("account:profile")}
                      className="block w-full text-left px-5 pb-3 border-b border-[#EAE5DC] hover:bg-[#FAF8F5] transition cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-[#262523] hover:text-[#B8934A] truncate">
                        Hello {user.name}
                      </p>
                      {user.mobile && (
                        <p className="text-[11px] text-[#6E685F] mt-0.5">
                          {user.mobile}
                        </p>
                      )}
                    </button>

                    <div className="py-2 border-b border-[#EAE5DC]">
                      <button
                        type="button"
                        onClick={() => handleNavClick("account:orders")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Orders
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick("wishlist-page")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Wishlist
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick("contact")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Contact Us
                      </button>
                    </div>

                    <div className="py-2 border-b border-[#EAE5DC]">
                      <button
                        type="button"
                        onClick={() => handleNavClick("account:coupons")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Coupons
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick("account:cards")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Saved Cards
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick("account:addresses")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Saved Addresses
                      </button>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleNavClick("account:edit-profile")}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-[#262523] hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Edit Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          if (onLogout) {
                            onLogout();
                          } else {
                            handleNavClick("login");
                          }
                        }}
                        className="block w-full text-left px-5 py-1.5 text-xs text-[#5C5852] hover:text-rose-600 hover:font-medium hover:bg-[#FAF8F5] transition cursor-pointer"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[#262523] mb-1">
                      Welcome to CELESTE
                    </p>
                    <p className="text-[11px] text-[#6E685F] mb-3.5 leading-relaxed">
                      To access orders, wishlist, and saved addresses.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNavClick("login")}
                      className="w-full border border-[#B8934A] text-[#B8934A] hover:bg-[#B8934A] hover:text-white text-[11px] uppercase tracking-widest font-medium py-2 transition cursor-pointer"
                    >
                      Login / Signup
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Heart Icon */}
          <button
            type="button"
            onClick={() => handleNavClick("wishlist")}
            aria-label="Wishlist"
            className="relative hover:opacity-70 transition flex items-center cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill={wishlistCount > 0 ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="ml-1 text-[10px] bg-[#B8934A] text-white w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Bag Icon */}
          <button
            type="button"
            onClick={() => handleNavClick("cart")}
            aria-label="Cart"
            className="relative hover:opacity-70 transition flex items-center cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="ml-1 text-[10px] bg-[#262523] text-white w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-t border-[#EAE5DF] px-6 py-5 space-y-4">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#262523] font-medium py-1"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("shop")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            Shop All
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("search")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            Search Products
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("about")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(user ? "account:profile" : "login")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            {user
              ? `My Account (${user.name.split(" ")[0]})`
              : "Sign In / Register"}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("wishlist")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            Wishlist ({wishlistCount})
          </button>
          <button
            type="button"
            onClick={() => handleNavClick("cart")}
            className="block w-full text-left text-xs uppercase tracking-widest text-[#5C5852] py-1"
          >
            Your Bag ({cartCount})
          </button>
        </div>
      )}
    </header>
  );
}