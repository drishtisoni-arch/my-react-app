import { TESTIMONIALS } from "../data/mockData";

export default function Testimonials() {
  return (
    <section className="bg-[#FAF8F5] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-[#262523] text-center mb-12">
          What Our Community Says
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 border border-[#EAE5DF] flex flex-col justify-between"
            >
              <div>
                <div className="flex space-x-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <svg key={idx} className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#5C5852] leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs font-medium text-[#262523]">{item.author}</h4>
                  <span className="text-[11px] text-[#7A746B]">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}