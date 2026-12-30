export const COUPONS = [
  {
    code: "CELESTE15",
    title: "Flat 15% off",
    minSpend: 0,
    expiryIso: "2026-12-31",
    type: "percent",
    value: 15,
  },
  {
    code: "CELESTE10",
    title: "Flat 10% off",
    minSpend: 1999,
    expiryIso: "2027-03-31",
    type: "percent",
    value: 10,
  },
  {
    code: "GLOW500",
    title: "Flat ₹500 off",
    minSpend: 4000,
    expiryIso: "2027-01-15",
    type: "flat",
    value: 500,
  },
  {
    code: "LUXE20",
    title: "Flat 20% off",
    minSpend: 10000,
    expiryIso: "2027-02-28",
    type: "percent",
    value: 20,
  },
];

export function calculateCouponDiscount(code, subtotal, usedCodes = []) {
  const cleanCode = code?.trim().toUpperCase();
  if (!cleanCode) {
    return { valid: false, discount: 0, error: "Enter a coupon code." };
  }

  const coupon = COUPONS.find((c) => c.code === cleanCode);
  if (!coupon) {
    return { valid: false, discount: 0, error: "Invalid coupon code." };
  }

  const todayIso = new Date().toISOString().split("T")[0];
  if (coupon.expiryIso < todayIso) {
    return { valid: false, discount: 0, error: "This coupon has expired." };
  }
  if (usedCodes.includes(cleanCode)) {
    return {
      valid: false,
      discount: 0,
      error: "You have already used this coupon.",
    };
  }
  if (subtotal < coupon.minSpend) {
    return {
      valid: false,
      discount: 0,
      error: `Add ₹${(coupon.minSpend - subtotal).toLocaleString("en-IN")} more to use ${cleanCode}.`,
    };
  }

  const discount =
    coupon.type === "flat"
      ? coupon.value
      : Math.round((subtotal * coupon.value) / 100);

  return { valid: true, discount, coupon, error: "" };
}