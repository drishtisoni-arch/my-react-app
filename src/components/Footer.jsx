export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#262523] text-[#D6D2CC] pt-14 md:pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3A3835]">
        {/* Brand Column with White Transparent Logo */}
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onNavigate?.("home")}
            className="flex items-center mb-5 cursor-pointer group max-w-full"
          >
            <img
              src="/celeste-logo.png"
              alt="CELESTE — Beauty Beyond the Ordinary"
              className="h-[76px] md:h-[96px] lg:h-[120px] w-auto max-w-full object-contain object-left group-hover:opacity-85 transition"
            />
          </button>
          <p className="text-xs leading-relaxed text-[#9E9890] max-w-xs">
            Pure ingredients, refined results. Celeste exists to elevate your daily ritual with conscious, high-performance skincare and cosmetics made to reveal your natural light.
          </p>

          {/* Social Media Circular Icons */}
          <div className="flex items-center gap-3 mt-5">
            <a
              href="https://www.instagram.com/drishaura/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CELESTE on Instagram"
              className="w-9 h-9 rounded-full border border-[#9E9890]/60 flex items-center justify-center text-[#D6D2CC] hover:border-white hover:text-white transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CELESTE on Facebook"
              className="w-9 h-9 rounded-full border border-[#9E9890]/60 flex items-center justify-center text-[#D6D2CC] hover:border-white hover:text-white transition"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CELESTE on X"
              className="w-9 h-9 rounded-full border border-[#9E9890]/60 flex items-center justify-center text-[#D6D2CC] hover:border-white hover:text-white transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <circle cx="12" cy="12" r="6" />
                <path strokeLinecap="round" d="M10 10l4 4m0-4l-4 4" />
              </svg>
            </a>
          </div>
        </div>

        {/* Shop Column */}
        <div>
          <h4 className="text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            Shop
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9E9890]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("skincare")}
                className="hover:text-white transition cursor-pointer"
              >
                Skincare
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("makeup")}
                className="hover:text-white transition cursor-pointer"
              >
                Makeup
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("body")}
                className="hover:text-white transition cursor-pointer"
              >
                Bath &amp; Bodycare
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("hair")}
                className="hover:text-white transition cursor-pointer"
              >
                Hair Care
              </button>
            </li>
          </ul>
        </div>

        {/* About Column */}
        <div>
          <h4 className="text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            About
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9E9890]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("story")}
                className="hover:text-white transition cursor-pointer"
              >
                Our Story
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("ingredients")}
                className="hover:text-white transition cursor-pointer"
              >
                Ingredients
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("sustainability")}
                className="hover:text-white transition cursor-pointer"
              >
                Sustainability
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("journal")}
                className="hover:text-white transition cursor-pointer"
              >
                Journal
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Care Column */}
        <div>
          <h4 className="text-[11px] uppercase tracking-widest text-white font-semibold mb-4">
            Customer Care
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9E9890]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("contact")}
                className="hover:text-white transition cursor-pointer"
              >
                Contact Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("shipping")}
                className="hover:text-white transition cursor-pointer"
              >
                Shipping &amp; Returns
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("faq")}
                className="hover:text-white transition cursor-pointer"
              >
                FAQs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate?.("track")}
                className="hover:text-white transition cursor-pointer"
              >
                Track Order
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Row */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#7A746B]">
        <p>© 2026 CELESTE Beauty. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 sm:mt-0">
          <button
            type="button"
            onClick={() => onNavigate?.("privacy")}
            className="hover:text-white transition cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.("terms")}
            className="hover:text-white transition cursor-pointer"
          >
            Terms of Service
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.("refund")}
            className="hover:text-white transition cursor-pointer"
          >
            Refund Policy
          </button>
        </div>
      </div>
    </footer>
  );
}