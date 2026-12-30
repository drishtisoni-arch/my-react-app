export default function Hero({ onExplore }) {
  return (
    <section id="home" className="bg-[#EFECE6] w-full overflow-hidden">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 md:h-[calc(100vh-96px)] md:max-h-[680px]">
        {/* Portrait Image (Top on Mobile, Right on Desktop) */}
        <div className="order-1 md:order-2 relative h-[340px] sm:h-[420px] md:h-full overflow-hidden">
          <img
            src="/home-banner.jpg"
            alt="CELESTE Beauty Portrait"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Brand Copy (Below Image on Mobile, Left on Desktop) */}
        <div className="order-2 md:order-1 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:pl-20 xl:pl-32 py-10 md:py-0">
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#7A746B] mb-2.5">
            Beauty Beyond the Ordinary
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#262523] leading-[1.15] mb-4 md:mb-5">
            Reveal Your Natural Radiance
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed max-w-md mb-6 md:mb-8">
            Consciously formulated products designed to nurture your skin from within, creating a luminous canvas for daily beauty.
          </p>
          <div>
            <button
              type="button"
              onClick={() => onExplore && onExplore()}
              className="inline-block bg-[#262523] text-white text-[11px] md:text-xs uppercase tracking-widest px-7 md:px-8 py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}