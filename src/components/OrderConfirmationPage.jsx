import { ALL_PRODUCTS } from "../data/mockData";
import Footer from "./Footer";

export default function OrderConfirmationPage({
  order,
  onNavigateHome,
  onNavigateShop,
}) {
  const formatPrice = (amount) => {
    return "₹" + amount.toLocaleString("en-IN");
  };

  const orderData = order || {
    invoiceNumber: "#CL-2026-00847",
    customer: {
      firstName: "Ananya",
      lastName: "Sharma",
      email: "ananya.sharma@example.com",
      phone: "+91 98250 12345",
      address1: "42 Altamount Road, Kemps Corner",
      address2: "",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400026",
      country: "India",
      cardNumber: "4532 8910 2345 4242",
      upiId: "ananya@okicici",
    },
    deliveryMethod: "standard",
    paymentMethod: "card",
    deliveryCost: 0,
    subtotal: 18800,
    orderTotal: 18800,
    items: [
      { ...ALL_PRODUCTS[0], selectedSize: "50ml", priceValue: 6950, quantity: 1 },
      { ...ALL_PRODUCTS[1], selectedSize: "50ml", priceValue: 4450, quantity: 2 },
      { ...ALL_PRODUCTS[2], selectedSize: "3.5g", priceValue: 2950, quantity: 1 },
    ],
  };

  const {
    customer,
    items,
    subtotal,
    deliveryCost,
    orderTotal,
    deliveryMethod,
    paymentMethod,
  } = orderData;

  const invoiceId = orderData.invoiceNumber || "#CL-2026-00847";
  const lastFourDigits = customer.cardNumber
    ? customer.cardNumber.replace(/\s+/g, "").slice(-4)
    : "4242";

  const deliveryLabel =
    deliveryMethod === "express"
      ? "Express Dispatch (1–2 Business Days)"
      : "Standard Delivery (3–5 Business Days)";

  const estimatedArrivalText =
    deliveryMethod === "express"
      ? "Expected arrival within 24–48 hours via CELESTE Priority Courier."
      : "Expected arrival within 3–5 business days via CELESTE Insured Courier.";

  const renderPaymentSummary = () => {
    if (paymentMethod === "cod") {
      return {
        title: "Cash on Delivery (COD)",
        detail: `Pay ${formatPrice(orderTotal)} in cash upon delivery`,
      };
    }
    if (paymentMethod === "upi") {
      return {
        title: "UPI Instant Payment",
        detail: `Verified UPI ID — ${customer.upiId || "ananya@okicici"}`,
      };
    }
    return {
      title: "Credit / Debit Card",
      detail: `Demo Gateway — Ending in •••• ${lastFourDigits}`,
    };
  };

  const paymentDisplay = renderPaymentSummary();

  return (
    <div className="bg-[#FAF8F5] min-h-screen flex flex-col">
      {/* Minimal Top Secure Header */}
      <header className="bg-[#FAF8F5] border-b border-[#EAE5DF]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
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
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Top Confirmation Hero Banner */}
      <section className="bg-[#F3EFEA] border-b border-[#EAE5DF] py-16 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-5 shadow-sm">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl text-[#262523] mb-3">
            Order Confirmed!
          </h1>

          <p className="text-xs md:text-sm text-[#5C5852] leading-relaxed mb-7">
            Thank you for your order,{" "}
            <span className="font-medium text-[#262523]">
              {customer.firstName || "Guest"}
            </span>
            . Your request has been recorded successfully in our database under
            invoice{" "}
            <span className="font-medium text-[#262523]">{invoiceId}</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                alert(
                  `Order ${invoiceId} is currently being prepared at the CELESTE Atelier.`
                )
              }
              className="w-full sm:w-auto bg-[#262523] text-white text-[10px] uppercase tracking-widest px-7 py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
            >
              Track Order Status
            </button>

            <button
              type="button"
              onClick={onNavigateShop}
              className="w-full sm:w-auto border border-[#D6D2CC] bg-white text-[#262523] text-[10px] uppercase tracking-widest px-7 py-3.5 hover:border-[#262523] transition cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>

      {/* Main Content: Delivery Information (Left) + Purchase Receipt Summary (Right) */}
      <main className="max-w-6xl mx-auto w-full px-6 py-14 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start flex-grow">
        {/* Left Column (2/3 width): Delivery Information + Dispatch Notice */}
        <div className="lg:col-span-2">
          <h2 className="font-serif text-xl md:text-2xl text-[#262523] pb-4 mb-6 border-b border-[#EAE5DF]">
            Delivery Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs mb-8">
            <div>
              <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#9A948C] mb-2">
                Shipping Destination
              </span>
              <p className="font-medium text-[#262523]">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="text-[#5C5852] mt-1 leading-relaxed">
                {customer.address1}
                {customer.address2 ? `, ${customer.address2}` : ""}
                <br />
                {customer.city}, {customer.state} {customer.postalCode},{" "}
                {customer.country}
              </p>
            </div>

            <div>
              <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#9A948C] mb-2">
                Estimated Delivery Date
              </span>
              <p className="font-medium text-[#262523]">{deliveryLabel}</p>
              <p className="text-[#5C5852] mt-1 leading-relaxed">
                {estimatedArrivalText}
              </p>
            </div>

            <div>
              <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#9A948C] mb-2">
                Contact Communication
              </span>
              <p className="text-[#262523]">{customer.email}</p>
              <p className="text-[#5C5852] mt-0.5">{customer.phone}</p>
            </div>

            <div>
              <span className="block text-[9px] font-semibold uppercase tracking-widest text-[#9A948C] mb-2">
                Method of Payment
              </span>
              <p className="font-medium text-[#262523]">
                {paymentDisplay.title}
              </p>
              <p className="text-[#5C5852] mt-0.5">{paymentDisplay.detail}</p>
            </div>
          </div>

          <div className="bg-[#F6ECEA] border border-[#E7D3CF] px-5 py-4 flex items-center gap-3 text-[11px] text-[#6E4D47]">
            <svg
              className="w-4 h-4 shrink-0 text-[#7C534C]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            <p>
              A dispatch notification and digital receipt copy have been routed
              to your registered email address. Please have your phone ready for
              courier SMS updates.
            </p>
          </div>
        </div>

        {/* Right Column (1/3 width): Purchase Receipt Summary */}
        <aside className="bg-white border border-[#EAE5DF] p-6">
          <h3 className="font-serif text-lg text-[#262523] pb-4 mb-4 border-b border-[#EAE5DF]">
            Purchase Receipt Summary
          </h3>

          <div className="space-y-4 pb-5 border-b border-[#EAE5DF]">
            {items.map((item) => {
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

          <div className="space-y-2.5 py-4 text-xs border-b border-[#EAE5DF]">
            <div className="flex justify-between text-[#5C5852]">
              <span>Subtotal</span>
              <span className="font-medium text-[#262523]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#5C5852]">
              <span>Shipping Fee</span>
              <span className="text-emerald-700 font-medium">
                {deliveryCost === 0 ? "Free" : formatPrice(deliveryCost)}
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between pt-4">
            <span className="text-sm font-medium text-[#262523]">
              Grand Total
            </span>
            <span className="text-base font-semibold text-[#262523]">
              {formatPrice(orderTotal)}
            </span>
          </div>
        </aside>
      </main>

      {/* Full Dark CELESTE Footer */}
      <Footer />
    </div>
  );
}