"use client";

interface Category {
  id: number;
  name: string;
  slug: string;
  emoji: string;
}

interface CategoryPickerProps {
  categories: Category[];
  selected: string;
  onSelect: (slug: string) => void;
}

export default function CategoryPicker({ categories, selected, onSelect }: CategoryPickerProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Select a category">
      {categories.map((cat) => (
        <button
          key={cat.slug}
          role="radio"
          aria-checked={selected === cat.slug}
          onClick={() => onSelect(cat.slug)}
          className={`p-4 rounded-xl border-2 text-center transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 ${
            selected === cat.slug
              ? "border-indigo-500 bg-indigo-500/20 text-white"
              : "border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600"
          }`}
        >
          <div className="text-2xl mb-1">{cat.emoji}</div>
          <div className="text-sm font-medium">{cat.name}</div>
        </button>
      ))}
    </div>
  );
}
