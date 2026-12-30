import React from "react";

export default function AboutPage({ onNavigate }) {
  const commitments = [
  {
    title: "Clean Ingredients",
    description:
      "We believe in thoughtful beauty choices. Every CELESTE product is selected with care, focusing on quality ingredients and formulations that complement different beauty needs and routines.",
    icon: (
      <img
        src="/abouticon1.png"
        alt="Clean Ingredients"
        className="w-9 h-9 object-contain"
      />
    ),
  },
  {
    title: "Cruelty Free",
    description:
      "We believe beauty should always be kind. CELESTE values ethical beauty practices and supports cruelty-free choices that respect animal welfare.",
    icon: (
      <img
        src="/abouticon2.png"
        alt="Cruelty Free"
        className="w-9 h-9 object-contain"
      />
    ),
  },
  {
    title: "Sustainable Packaging",
    description:
      "We value a more thoughtful approach to packaging, encouraging responsible choices and materials that help reduce environmental impact.",
    icon: (
      <img
        src="/abouticon3.png"
        alt="Sustainable Packaging"
        className="w-9 h-9 object-contain"
      />
    ),
  },
];

  const standards = [
    {
      subtitle: "01 / EVERYDAY INDULGENCE",
      title: "Beauty in Every Routine",
      description:
        "Turn simple daily rituals into enjoyable experiences with beauty essentials that bring comfort, care, and a touch of luxury.",
      image:
        "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    },
    {
      subtitle: "02 / THE BEAUTY OF CHOICE",
      title: "Something for Every You",
      description:
        "Explore a diverse world of beauty designed to complement your personal preferences, individual style, and everyday needs.",
      image:
        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    },
    {
      subtitle: "03 / CONFIDENCE & EXPRESSION",
      title: "Embrace Your Own Beauty",
      description:
        "Celebrate what makes you unique with products that inspire creativity, self-expression, and confidence every day.",
      image:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <main className="bg-[#FAF8F5] text-[#262523]">
      {/* 1. Split Hero Banner ("Our Story") */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#F2EDE6]">
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24 max-w-2xl lg:ml-auto">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8897E] font-medium mb-3">
            Welcome to Celeste
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-[#262523] font-normal tracking-tight mb-6">
            Our Story
          </h1>
          <p className="text-sm leading-relaxed text-[#6E685F] max-w-md">
            Celeste began with a vision to redefine everyday beauty through thoughtful care, timeless elegance, and innovation. Founded in Ahmedabad, our brand brings together a world of beauty and personal care, celebrating a harmonious blend of quality ingredients, conscious formulations, and modern beauty essentials. We believe beauty is more than a routine — it is a personal expression of confidence, care, and individuality.
          </p>
        </div>

        {/* Exact Figma Story Image */}
        <div className="h-[340px] sm:h-[440px] lg:h-[520px] w-full overflow-hidden bg-[#EAE5DC]">
          <img
            src="/about-ourstory.jpg"
            alt="CELESTE botanical roses, eucalyptus leaves, and serum dropper tray"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Mission Split Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Exact Figma Mission Image */}
          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#EAE5DC]">
            <img
              src="/about-ourmission.jpg"
              alt="Radiant glowing skin in warm natural sunlight"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-lg">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8897E] font-medium block mb-3">
              Our Mission
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#262523] leading-snug mb-6">
              Thoughtful Formulations for Every Daily Ritual
            </h2>
            <p className="text-sm leading-relaxed text-[#6E685F] mb-4">
              At CELESTE, our mission is to make beauty and self-care an enjoyable part of everyday life. We bring together thoughtfully selected beauty essentials that celebrate quality, innovation, and individuality. From everyday routines to special moments, we aim to offer products that complement diverse beauty needs, inspire confidence, and make every self-care experience feel special. We believe beauty is personal, and everyone deserves to feel confident, comfortable, and beautiful in their own way.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Conscious Commitments (3 White Cards on Warm Sand Strip) */}
      <section className="bg-[#F2EDE6] py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8897E] font-medium block mb-2">
              Our Pillars
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#262523]">
              Conscious Commitments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {commitments.map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 md:p-9 border border-[#EAE5DC]/80 rounded-sm shadow-[0_2px_12px_rgba(38,37,35,0.03)]"
              >
                <div className="w-10 h-10 rounded-full bg-[#F5F1EB] flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg text-[#262523] mb-3">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6E685F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Craft & Standards (Showcasing All 8 CELESTE Categories) */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8897E] font-medium block mb-2">
            THE ART OF SELF-CARE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#262523]">
           Make Every Moment Beautiful
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {standards.map((card) => (
            <div key={card.title} className="group">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#EAE5DC] mb-4">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#B8897E] font-medium block mb-1">
                {card.subtitle}
              </span>
              <h3 className="font-serif text-lg text-[#262523] mb-2">
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#6E685F]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Soft Dusty Blush CTA Banner */}
      <section className="bg-[#F3E7E6] py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-[#262523] mb-4">
            Elevate Your Everyday
          </h2>
          <p className="text-xs md:text-sm leading-relaxed text-[#6E685F] mb-8">
            Bring elegance to your daily rituals with beauty essentials that inspire confidence, creativity, and self-expression.
          </p>
          <button
            type="button"
            onClick={() => onNavigate?.("shop")}
            className="bg-[#262523] hover:bg-[#3A3835] text-white text-[11px] uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition cursor-pointer"
          >
            Shop Now
          </button>
        </div>
      </section>
    </main>
  );
}