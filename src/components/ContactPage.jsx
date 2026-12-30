import React, { useState } from "react";

export default function ContactPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "Skincare consultation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaqs, setOpenFaqs] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({
      fullName: "",
      email: "",
      subject: "Skincare consultation",
      message: "",
    });
  };

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const faqs = [
    {
      question: "Are CELESTE products suitable for all skin types?",
      answer:
        "CELESTE offers a variety of beauty and personal care products designed for different needs and preferences. We recommend checking individual product descriptions and ingredient lists to find products that best suit your skin type.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "We offer hassle-free returns and exchanges on all eligible unopened and unused items within 14 days of delivery. Simply reach out to our customer care team with your order ID for assistance.",
    },
    {
      question: "How long does shipping take across India?",
      answer:
        "Orders within Ahmedabad and major metro cities arrive within 2–3 business days. Standard shipping across the rest of India takes 4–6 business days, with complimentary shipping on orders over ₹10,000.",
    },
    {
      question: "Are all CELESTE formulations cruelty-free and clean?",
      answer:
        "Yes, 100% of CELESTE products are cruelty-free. We are committed to ethical beauty practices, ensuring that none of our products are tested on animals at any stage of development.",
    },
  ];

  return (
    <main className="bg-[#FAF8F5] text-[#262523]">
      {/* Top Breadcrumb & Page Title */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-8 border-b border-[#EAE5DC]">
        <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-[#9E9890] mb-3">
          <button
            type="button"
            onClick={() => onNavigate?.("home")}
            className="hover:text-[#262523] transition cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#262523] font-medium">Contact</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-[#262523] font-normal tracking-tight">
          Get in Touch
        </h1>
      </section>

      {/* Main 2-Column Contact Form + Headquarters Info */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Send us a Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl text-[#262523] mb-6">
              Send us a Message
            </h2>

            {submitted && (
              <div className="mb-6 p-4 bg-[#F2EDE6] border border-[#C5A059]/40 text-xs text-[#262523] flex items-center justify-between">
                <span>
                  Thank you for reaching out to CELESTE. Our beauty specialists will reply within 24 hours.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[11px] uppercase tracking-widest underline ml-4 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6E685F] font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Aarav Mehta"
                  className="w-full bg-white border border-[#EAE5DC] px-4 py-3 text-xs text-[#262523] placeholder-[#B0AAA0] focus:outline-none focus:border-[#262523] transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6E685F] font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="aarav@example.com"
                  className="w-full bg-white border border-[#EAE5DC] px-4 py-3 text-xs text-[#262523] placeholder-[#B0AAA0] focus:outline-none focus:border-[#262523] transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6E685F] font-medium mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-white border border-[#EAE5DC] px-4 py-3 text-xs text-[#262523] focus:outline-none focus:border-[#262523] transition"
                >
                  <option value="Skincare consultation">Skincare consultation</option>
                  <option value="Makeup & Shade Matching">Makeup &amp; Shade Matching</option>
                  <option value="Haircare & Bodycare Inquiry">Haircare &amp; Bodycare Inquiry</option>
                  <option value="Sunscreen, Lip & Eye Care">Sunscreen, Lip &amp; Eye Care</option>
                  <option value="Order & Shipping Support">Order &amp; Shipping Support</option>
                  <option value="Press & Partnerships">Press &amp; Partnerships</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#6E685F] font-medium mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help your skin ritual today..."
                  className="w-full bg-white border border-[#EAE5DC] px-4 py-3 text-xs text-[#262523] placeholder-[#B0AAA0] focus:outline-none focus:border-[#262523] transition resize-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Our Headquarters + Boutique Map Card (5 cols) */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl text-[#262523] mb-6">
              Our Headquarters
            </h2>

            <div className="space-y-5 mb-8">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#B8897E] font-medium mb-1">
                  Email Us
                </span>
                <p className="text-xs text-[#262523]">hello@celestebeauty.in</p>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#B8897E] font-medium mb-1">
                  Call Us
                </span>
                <p className="text-xs text-[#262523]">+91 79 2640 8820</p>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#B8897E] font-medium mb-1">
                  Store Address
                </span>
                <p className="text-xs text-[#262523]">
                  24 CG Road, Navrangpura, Ahmedabad, Gujarat 380009
                </p>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#B8897E] font-medium mb-1">
                  Business Hours
                </span>
                <p className="text-xs text-[#6E685F]">
                  Monday – Saturday: 10:00 AM – 8:00 PM
                </p>
                <p className="text-xs text-[#6E685F]">Sunday: Closed</p>
              </div>
            </div>

            {/* Editorial Illustrated Boutique Map Card */}
            <div className="relative w-full h-56 rounded-sm overflow-hidden border border-[#EAE5DC] bg-[#F4EFE8]">
              <svg
                viewBox="0 0 400 220"
                className="w-full h-full object-cover"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Soft Pastel Map Zones */}
                <rect width="400" height="220" fill="#F6F1EA" />
                <path
                  d="M0 35 Q120 20 210 55 T400 30 L400 0 L0 0 Z"
                  fill="#DCE7EC"
                />
                <circle cx="205" cy="115" r="78" fill="#F3DFDC" opacity="0.85" />
                <circle cx="205" cy="115" r="46" fill="#EBD0CC" opacity="0.9" />
                {/* Map Roads */}
                <path
                  d="M20 180 C110 140, 260 150, 385 95"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                <path
                  d="M95 15 C140 85, 180 145, 235 215"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                <path
                  d="M265 20 C245 90, 220 140, 175 215"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
                {/* Botanical Corner Accents */}
                <circle cx="18" cy="42" r="10" fill="#B7C4B1" opacity="0.7" />
                <circle cx="12" cy="64" r="8" fill="#9FB099" opacity="0.7" />
                <circle cx="24" cy="82" r="9" fill="#B7C4B1" opacity="0.7" />
                <circle cx="382" cy="36" r="11" fill="#B7C4B1" opacity="0.7" />
                <circle cx="388" cy="58" r="8" fill="#9FB099" opacity="0.7" />
                {/* Location Pin */}
                <circle cx="205" cy="108" r="7" fill="#262523" />
                <circle cx="205" cy="108" r="2.5" fill="#FAF8F5" />
              </svg>

              {/* Floating Address Card Overlay */}
              <div className="absolute bottom-3 right-3 bg-[#FAF8F5]/95 backdrop-blur-xs border border-[#EAE5DC] px-3.5 py-2.5 shadow-xs max-w-[205px]">
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#B8897E] font-semibold mb-0.5">
                  CELESTE Flagship Studio
                </p>
                <p className="text-[10px] text-[#262523] leading-snug">
                  24 CG Road, Navrangpura, Ahmedabad
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Frequently Asked Questions */}
      <section id="faq-section" className="scroll-mt-24 bg-[#F2EDE6] py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8897E] font-medium block mb-2">
              Inquiries
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#262523]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DFD9CE] border-t border-b border-[#DFD9CE]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqs.includes(idx);
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#262523]">
                      {faq.question}
                    </span>
                    <span className="text-[#262523] text-xl leading-none font-light shrink-0 select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-xs text-[#6E685F] leading-relaxed mt-2 pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}