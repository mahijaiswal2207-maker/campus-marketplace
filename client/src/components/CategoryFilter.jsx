const CATEGORIES = ['All', 'Books', 'Cycles', 'Electronics', 'Furniture', 'Gadgets', 'Stationery', 'Clothing', 'Other'];

const ICONS = {
  All: '🛍️', Books: '📚', Cycles: '🚲', Electronics: '💻',
  Furniture: '🪑', Gadgets: '📱', Stationery: '✏️', Clothing: '👕', Other: '📦',
};

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selected === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
          }`}
        >
          <span>{ICONS[cat]}</span>
          {cat}
        </button>
      ))}
    </div>
  );
}
