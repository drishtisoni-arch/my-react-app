import './App.css';
import { useState, useEffect } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import NewArrivals from "./components/NewArrivals";
import BestSellers from "./components/BestSellers";
import BrandStory from "./components/BrandStory";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import ShopPage from "./components/ShopPage";
import AboutPage from "./components/AboutPage";
import ProductDetailsPage from "./components/ProductDetailsPage";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import OrderConfirmationPage from "./components/OrderConfirmationPage";
import ContactPage from "./components/ContactPage";
import WishlistPage from "./components/WishlistPage";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import SearchOverlay from "./components/SearchOverlay";
import LoginPage from "./components/LoginPage";
import AccountDashboard from "./components/AccountDashboard";
import Footer from "./components/Footer";
import { ALL_PRODUCTS } from "./data/mockData";

const POLICY_CONTENT = {
  shipping: {
    title: "Shipping & Returns",
    subtitle: "COMPLIMENTARY DELIVERY & HASSLE-FREE RETURNS",
    body: [
      "Complimentary standard shipping on all orders above ₹4,000 across India. Orders are dispatched within 24–48 business hours from our Ahmedabad studio.",
      "Unopened products in original packaging may be returned or exchanged within 14 days of delivery. Contact care@celestebeauty.in with your order number to initiate a return.",
    ],
  },
  track: {
    title: "Track Your Order",
    subtitle: "REAL-TIME SHIPMENT UPDATES",
    body: [
      "Once your CELESTE ritual ships, you will receive an SMS and email with your live courier tracking link.",
      "Need immediate status assistance? Reach out via our Contact Us page with your invoice ID (e.g., #CL-2026-XXXXX).",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "YOUR DATA & TRUST",
    body: [
      "CELESTE respects your privacy. Personal details collected during checkout or newsletter signup are used solely to fulfill orders and share curated skincare updates.",
      "We never sell or rent your personal information to third parties.",
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "GENTLE GUIDELINES FOR USING CELESTE",
    body: [
      "All formulations, product imagery, and brand assets on CELESTE Beauty are proprietary. Prices are listed in INR inclusive of applicable taxes.",
      "For external use only. Always perform a patch test before introducing new botanical actives into your routine.",
    ],
  },
  refund: {
    title: "Refund Policy",
    subtitle: "TRANSPARENT & HASSLE-FREE REFUNDS",
    body: [
      "Unopened, unused products returned in their original packaging within 14 days of delivery are eligible for a full refund to your original payment method.",
      "Once your return is received and inspected at our Ahmedabad studio, refunds are processed within 5–7 business days. For damaged or wrong items, email hello@celestebeauty.in within 48 hours of delivery.",
    ],
  },
};

function readUserStorage(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [user, setUser] = useState(() =>
    readUserStorage("celeste_user", null)
  );
  const [cart, setCart] = useState(() => {
    const savedUser = readUserStorage("celeste_user", null);
    return savedUser?.email
      ? readUserStorage(`celeste_cart_${savedUser.email}`, [])
      : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const savedUser = readUserStorage("celeste_user", null);
    return savedUser?.email
      ? readUserStorage(`celeste_wishlist_${savedUser.email}`, [])
      : [];
  });
  const [orders, setOrders] = useState(() => {
    const savedUser = readUserStorage("celeste_user", null);
    return savedUser?.email
      ? readUserStorage(`celeste_orders_${savedUser.email}`, [])
      : [];
  });

  const [activePage, setActivePage] = useState("home");
  const [accountSection, setAccountSection] = useState("overview");
  const [shopCategory, setShopCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(ALL_PRODUCTS[0]);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [pendingAction, setPendingAction] = useState(null);
  const [authNotice, setAuthNotice] = useState("");

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`celeste_cart_${user.email}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(
        `celeste_wishlist_${user.email}`,
        JSON.stringify(wishlist)
      );
    }
  }, [wishlist, user]);

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(
        `celeste_orders_${user.email}`,
        JSON.stringify(orders)
      );
    }
  }, [orders, user]);

  const promptLoginForAction = (noticeText, actionObj = null) => {
    setIsCartDrawerOpen(false);
    setIsWishlistDrawerOpen(false);
    setIsSearchOpen(false);
    setPendingAction(actionObj);
    setAuthNotice(noticeText);
    setActivePage("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const applyCartAddition = (currentCart, product) => {
    const sizeLabel =
      product.selectedSize || product.sizes?.[0]?.label || "Standard";
    const priceValue = product.priceValue || 4500;
    const itemKey = `${product.id}-${sizeLabel}`;

    const existingIndex = currentCart.findIndex(
      (item) => `${item.id}-${item.selectedSize || "default"}` === itemKey
    );
    if (existingIndex > -1) {
      const updated = [...currentCart];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + 1,
      };
      return updated;
    }
    return [
      ...currentCart,
      {
        ...product,
        selectedSize: sizeLabel,
        priceValue,
        quantity: 1,
      },
    ];
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("celeste_user", JSON.stringify(userData));

    let userCart = readUserStorage(`celeste_cart_${userData.email}`, []);
    let userWishlist = readUserStorage(
      `celeste_wishlist_${userData.email}`,
      []
    );
    const userOrders = readUserStorage(`celeste_orders_${userData.email}`, []);

    setOrders(userOrders);

    if (pendingAction?.type === "cart" && pendingAction.product) {
      userCart = applyCartAddition(userCart, pendingAction.product);
      setCart(userCart);
      setWishlist(userWishlist);
      setPendingAction(null);
      setAuthNotice("");
      setActivePage("home");
      setIsCartDrawerOpen(true);
      return;
    }

    if (pendingAction?.type === "wishlist" && pendingAction.product) {
      const exists = userWishlist.some(
        (item) => item.id === pendingAction.product.id
      );
      if (!exists) {
        userWishlist = [...userWishlist, pendingAction.product];
      }
      setCart(userCart);
      setWishlist(userWishlist);
      setPendingAction(null);
      setAuthNotice("");
      setActivePage("home");
      setIsWishlistDrawerOpen(true);
      return;
    }

    setCart(userCart);
    setWishlist(userWishlist);
    setPendingAction(null);
    setAuthNotice("");
    setAccountSection("overview");
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setAccountSection("overview");
    setPendingAction(null);
    setAuthNotice("");
    setIsCartDrawerOpen(false);
    setIsWishlistDrawerOpen(false);
    setIsSearchOpen(false);
    localStorage.removeItem("celeste_user");
    setActivePage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteAccount = (target) => {
    if (target?.email) {
      localStorage.removeItem(`celeste_orders_${target.email}`);
      localStorage.removeItem(`celeste_cart_${target.email}`);
      localStorage.removeItem(`celeste_wishlist_${target.email}`);
      localStorage.removeItem(`celeste_addresses_${target.email}`);
      localStorage.removeItem(`celeste_cards_${target.email}`);
      localStorage.removeItem(`celeste_upi_${target.email}`);

      const registered = readUserStorage("celeste_registered_users", []);
      const filteredUsers = registered.filter(
        (u) => u.email?.toLowerCase() !== target.email.toLowerCase()
      );
      localStorage.setItem(
        "celeste_registered_users",
        JSON.stringify(filteredUsers)
      );
    }
    handleLogout();
  };

  const handleToggleWishlist = (product) => {
    if (!user) {
      promptLoginForAction(
        "Please sign in or create an account to save items to your wishlist.",
        { type: "wishlist", product }
      );
      return;
    }

    setWishlist((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const handleRemoveFromWishlist = (productId) => {
    if (!user) return;
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  };

  const wishlistIds = user ? wishlist.map((item) => item.id) : [];

  const handleAddToCart = (product, openDrawer = true) => {
    if (!user) {
      promptLoginForAction(
        "Please sign in or create an account to add products to your shopping bag.",
        { type: "cart", product }
      );
      return;
    }

    setCart((prev) => applyCartAddition(prev, product));

    if (openDrawer) {
      setIsWishlistDrawerOpen(false);
      setIsCartDrawerOpen(true);
    }
  };

  const handleUpdateQuantity = (itemKey, newQty) => {
    if (!user) return;
    if (newQty <= 0) {
      handleRemoveItem(itemKey);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        `${item.id}-${item.selectedSize || "default"}` === itemKey
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveItem = (itemKey) => {
    if (!user) return;
    setCart((prev) =>
      prev.filter(
        (item) => `${item.id}-${item.selectedSize || "default"}` !== itemKey
      )
    );
  };

  const handleNavigate = (page) => {
    if (page.startsWith("account:")) {
      const section = page.split(":")[1];
      if (!user) {
        promptLoginForAction(
          "Please sign in or create an account to access your account."
        );
        return;
      }
      setAccountSection(section);
      setActivePage("login");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "search") {
      setIsCartDrawerOpen(false);
      setIsWishlistDrawerOpen(false);
      setIsSearchOpen(true);
      return;
    }

    if (page === "cart" || page === "cart-page") {
      if (!user) {
        promptLoginForAction(
          "Please sign in or create an account to view your shopping bag."
        );
        return;
      }
      if (page === "cart") {
        setIsWishlistDrawerOpen(false);
        setIsSearchOpen(false);
        setIsCartDrawerOpen(true);
        return;
      }
      setActivePage("cart");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "wishlist" || page === "wishlist-page") {
      if (!user) {
        promptLoginForAction(
          "Please sign in or create an account to view your wishlist."
        );
        return;
      }
      if (page === "wishlist") {
        setIsCartDrawerOpen(false);
        setIsSearchOpen(false);
        setIsWishlistDrawerOpen(true);
        return;
      }
      setActivePage("wishlist");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "checkout" && !user) {
      promptLoginForAction(
        "Please sign in or create an account to proceed to checkout."
      );
      return;
    }

    if (page !== "login") {
      setAuthNotice("");
    }

    const categoryMap = {
      skincare: "Skincare",
      makeup: "Makeup",
      body: "Bath & Bodycare",
      hair: "Hair Care",
    };

    if (categoryMap[page]) {
      setShopCategory(categoryMap[page]);
      setActivePage("shop");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (["story", "ingredients", "sustainability", "journal"].includes(page)) {
      setActivePage("about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "faq") {
      setActivePage("contact");
      setTimeout(() => {
        const faqEl = document.getElementById("faq-section");
        if (faqEl) {
          faqEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
      return;
    }

    if (POLICY_CONTENT[page]) {
      setInfoModalKey(page);
      return;
    }

    if (page === "shop") {
      setShopCategory("All");
    }
    if (page === "login" && user) {
      setAccountSection("overview");
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setActivePage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReviewProduct = (product) => {
    setSelectedProduct(product);
    setActivePage("product");
    setTimeout(() => {
      const reviewsEl = document.getElementById("customer-reviews");
      if (reviewsEl) {
        reviewsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
  };

  const handlePlaceOrder = (orderDetails) => {
    const randomInvoice = `#CL-2026-${Math.floor(
      10000 + Math.random() * 90000
    )}`;
    const newOrder = {
      ...orderDetails,
      invoiceNumber: randomInvoice,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Processing",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setConfirmedOrder(newOrder);
    setCart([]);
    handleNavigate("confirmation");
  };

  const totalCartCount = user
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  if (activePage === "checkout" && user) {
    return (
      <CheckoutPage
        cartItems={cart}
        user={user}
        onNavigateHome={() => handleNavigate("home")}
        onNavigateCart={() => handleNavigate("cart-page")}
        onPlaceOrder={handlePlaceOrder}
      />
    );
  }

  if (activePage === "confirmation") {
    return (
      <OrderConfirmationPage
        order={confirmedOrder}
        onNavigateHome={() => handleNavigate("home")}
        onNavigateShop={() => handleNavigate("shop")}
      />
    );
  }

  const activePolicy = infoModalKey ? POLICY_CONTENT[infoModalKey] : null;

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col font-sans text-[#262523] bg-[#FAF8F5]">
      <AnnouncementBar />
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={user ? wishlist.length : 0}
        user={user}
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        onBackFromProduct={() => handleNavigate("shop")}
      />

      <main className="flex-grow">
        {activePage === "home" && (
          <>
            <Hero onExplore={() => handleNavigate("shop")} />
            <CategorySection
              onSelectCategory={(cat) => {
                setShopCategory(cat || "All");
                setActivePage("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <NewArrivals
              onAddToCart={handleAddToCart}
              onSelectProduct={handleSelectProduct}
              onViewAll={() => handleNavigate("shop")}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
            <BestSellers
              onAddToCart={handleAddToCart}
              onSelectProduct={handleSelectProduct}
              onViewAll={() => handleNavigate("shop")}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
            <BrandStory onReadStory={() => handleNavigate("about")} />
            <Testimonials />
            <Newsletter />
          </>
        )}

        {activePage === "shop" && (
          <ShopPage
            initialCategory={shopCategory}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => handleNavigate("home")}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activePage === "about" && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {activePage === "product" && (
          <ProductDetailsPage
            product={selectedProduct}
            user={user}
            onAddToCart={handleAddToCart}
            onNavigateHome={() => handleNavigate("home")}
            onNavigateShop={() => handleNavigate("shop")}
            onNavigateLogin={() => handleNavigate("login")}
            onSelectProduct={handleSelectProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activePage === "cart" && user && (
          <CartPage
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onNavigateShop={() => handleNavigate("shop")}
            onNavigateCheckout={() => handleNavigate("checkout")}
          />
        )}

        {activePage === "wishlist" && user && (
          <WishlistPage
            wishlistItems={wishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigateShop={() => handleNavigate("shop")}
          />
        )}

        {activePage === "contact" && (
          <ContactPage onNavigate={handleNavigate} />
        )}

        {activePage === "login" && user ? (
          <AccountDashboard
            user={user}
            initialSection={accountSection}
            orders={orders}
            onUpdateOrders={setOrders}
            onBuyAgain={(product) => handleAddToCart(product, true)}
            onReviewProduct={handleReviewProduct}
            onUpdateUser={(updated) => {
              setUser(updated);
              localStorage.setItem("celeste_user", JSON.stringify(updated));
            }}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onNavigate={handleNavigate}
          />
        ) : activePage === "login" ? (
          <LoginPage
            user={user}
            authNotice={authNotice}
            onClearAuthNotice={() => setAuthNotice("")}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onNavigateHome={() => handleNavigate("home")}
            onNavigateShop={() => handleNavigate("shop")}
            onNavigateWishlist={() => handleNavigate("wishlist-page")}
          />
        ) : null}
      </main>

      <Footer onNavigate={handleNavigate} />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
      />

      {user && (
        <CartDrawer
          isOpen={isCartDrawerOpen}
          onClose={() => setIsCartDrawerOpen(false)}
          cartItems={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onNavigateCheckout={() => handleNavigate("checkout")}
          onNavigateCart={() => handleNavigate("cart-page")}
          onNavigateShop={() => handleNavigate("shop")}
        />
      )}

      {user && (
        <WishlistDrawer
          isOpen={isWishlistDrawerOpen}
          onClose={() => setIsWishlistDrawerOpen(false)}
          wishlistItems={wishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onMoveToBag={(product) => handleAddToCart(product, true)}
          onSelectProduct={handleSelectProduct}
          onNavigateWishlist={() => handleNavigate("wishlist-page")}
          onNavigateShop={() => handleNavigate("shop")}
        />
      )}

      {activePolicy && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInfoModalKey(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E6E0D6] max-w-lg w-full p-7 sm:p-9 relative shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInfoModalKey(null)}
              className="absolute top-4 right-5 text-xs uppercase tracking-widest text-[#7A746B] hover:text-[#262523] cursor-pointer"
            >
              Close ✕
            </button>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B8934A] font-medium mb-2">
              {activePolicy.subtitle}
            </p>
            <h3 className="font-serif text-2xl text-[#262523] mb-4">
              {activePolicy.title}
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#5C5852] leading-relaxed">
              {activePolicy.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-[#E6E0D6] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setInfoModalKey(null);
                  handleNavigate("contact");
                }}
                className="text-xs uppercase tracking-widest text-[#B8934A] hover:underline cursor-pointer"
              >
                Need More Help? Contact Us
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}