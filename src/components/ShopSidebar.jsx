import { ALL_CATEGORIES } from "../data/mockData";

const PRICE_RANGES = [
  { id: "under-3000", label: "Under ₹3,000" },
  { id: "3000-4500", label: "₹3,000 – ₹4,500" },
  { id: "over-4500", label: "Over ₹4,500" },
];

const RATINGS = [
  { value: 5, stars: 5, label: "& Up" },
  { value: 4.8, stars: 4, label: "& Up" },
  { value: 4.5, stars: 3, label: "& Up" },
];

export default function ShopSidebar({
  selectedCategories = [],
  onToggleCategory = () => {},
  selectedPrices = [],
  onTogglePrice = () => {},
  minRating = null,
  onSelectRating = () => {},
}) {
  return (
    <aside className="w-full lg:w-60 shrink-0 space-y-8">
      {/* Category Filter */}
      <div className="pb-6 border-b border-[#EAE5DF]">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#262523] mb-4">
          Category
        </h3>
        <ul className="space-y-2.5">
          {ALL_CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat.title);
            return (
              <li key={cat.id}>
                <label className="flex items-center space-x-2.5 text-xs text-[#5C5852] cursor-pointer hover:text-[#262523]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleCategory(cat.title)}
                    className="w-3.5 h-3.5 accent-[#262523] border-[#D6D2CC] rounded-sm cursor-pointer"
                  />
                  <span>{cat.title}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range Filter */}
      <div className="pb-6 border-b border-[#EAE5DF]">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#262523] mb-4">
          Price Range
        </h3>
        <ul className="space-y-2.5">
          {PRICE_RANGES.map((range) => {
            const checked = selectedPrices.includes(range.id);
            return (
              <li key={range.id}>
                <label className="flex items-center space-x-2.5 text-xs text-[#5C5852] cursor-pointer hover:text-[#262523]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onTogglePrice(range.id)}
                    className="w-3.5 h-3.5 accent-[#262523] border-[#D6D2CC] rounded-sm cursor-pointer"
                  />
                  <span>{range.label}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#262523] mb-4">
          Rating
        </h3>
        <ul className="space-y-2.5">
          {RATINGS.map((item) => {
            const checked = minRating === item.value;
            return (
              <li key={item.value}>
                <label className="flex items-center space-x-2.5 text-xs text-[#5C5852] cursor-pointer hover:text-[#262523]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onSelectRating(checked ? null : item.value)
                    }
                    className="w-3.5 h-3.5 accent-[#262523] border-[#D6D2CC] rounded-sm cursor-pointer"
                  />
                  <span className="flex items-center space-x-1">
                    <span className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 ${
                            i < item.stars ? "fill-current" : "text-[#D6D2CC] fill-current"
                          }`}
                          viewBox="0 0 24 24"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </span>
                    <span className="text-[11px] text-[#7A746B] ml-1">
                      {item.label}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}