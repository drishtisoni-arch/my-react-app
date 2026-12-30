export default function BrandStory({ onReadStory }) {
  return (
    <section id="about" className="bg-[#F3EFEA] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] overflow-hidden bg-[#EAE5DF]">
          <img
            src="/home-philosophy.jpg"
            alt="Botanical luxury formulations"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:pl-8">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A746B] block mb-3">
           Our Philosophy
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#262523] leading-tight mb-5">
            Conscious beauty, without compromise.
          </h2>
          <p className="text-sm text-[#5C5852] leading-relaxed mb-8 max-w-md">
            At CELESTE, we believe in beauty guided by quality, thoughtful choices, and innovation. Every product is carefully selected to bring together modern beauty, trusted formulations, and everyday care. Our commitment is to make beauty more meaningful through elegance, individuality, and a thoughtful approach to self-care.
          </p>
          <button
        type="button"
        onClick={onReadStory}
        className="... cursor-pointer"
      >
        Read Our Story
      </button>
        </div>
      </div>
    </section>
  );
}