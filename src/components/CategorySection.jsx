import { HOME_CATEGORIES } from "../data/mockData";

export default function CategorySection({ onSelectCategory }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#262523] mb-6 md:mb-8">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {HOME_CATEGORIES.map((category) => (
          <div
            key={category.id}
            onClick={() => onSelectCategory && onSelectCategory(category.title)}
            className="group cursor-pointer"
          >
            <div className="aspect-[4/3] sm:aspect-square overflow-hidden bg-[#EFECE6] mb-2.5">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm text-[#262523] font-medium">
              <span>{category.title}</span>
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}