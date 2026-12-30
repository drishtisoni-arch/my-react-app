import { useState } from "react";

const NEWSLETTER_STORAGE_KEY = "celeste_newsletter_subscribers";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // { type: "success" | "error", text: string }

  const isValidEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val.trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();

    if (!cleaned) {
      setStatus({
        type: "error",
        text: "Please enter your email address.",
      });
      return;
    }

    if (!isValidEmail(cleaned)) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    try {
      const saved = localStorage.getItem(NEWSLETTER_STORAGE_KEY);
      const subscribers = saved ? JSON.parse(saved) : [];

      if (subscribers.includes(cleaned)) {
        setStatus({
          type: "error",
          text: "This email is already subscribed to the CELESTE Family.",
        });
        return;
      }

      localStorage.setItem(
        NEWSLETTER_STORAGE_KEY,
        JSON.stringify([...subscribers, cleaned])
      );
    } catch {
      // Still show confirmation if browser storage is restricted
    }

    setEmail("");
    setStatus({
      type: "success",
      text: "Thank you for subscribing! Use code CELESTE15 for 15% off your first luxury ritual order.",
    });
  };

  return (
    <section className="bg-[#F3E9E7] py-16 px-6 text-center">
      <div className="max-w-xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-[#262523] mb-3">
          Join the CELESTE Family
        </h2>
        <p className="text-xs md:text-sm text-[#5C5852] mb-6">
          Subscribe to receive first access to product drops, curated beauty wisdom, and 15% off your first luxury ritual order.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status) setStatus(null);
            }}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="flex-1 bg-white px-4 py-3 text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none border border-[#E2D6D3] focus:border-[#262523] transition"
          />
          <button
            type="submit"
            className="bg-[#262523] text-white text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#3D3B38] transition cursor-pointer"
          >
            Subscribe
          </button>
        </form>

        {status && (
          <div
            role="status"
            className={`mt-4 max-w-md mx-auto px-4 py-2.5 text-xs border flex items-center justify-between gap-3 text-left ${
              status.type === "success"
                ? "bg-white border-[#C5A059]/50 text-[#262523]"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            <span>{status.text}</span>
            <button
              type="button"
              onClick={() => setStatus(null)}
              aria-label="Dismiss message"
              className="text-[10px] uppercase tracking-widest underline shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}