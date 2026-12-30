import type { Category } from '../types';

export type CategoryChoice = Category | 'All';

type CategoryFilterProps = {
  categories: CategoryChoice[];
  selected: CategoryChoice;
  onSelect: (choice: CategoryChoice) => void;
};

export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group"
      aria-label="Category">
      {categories.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={c === selected}
          onClick={() => onSelect(c)}
          className={c === selected
            ? 'rounded-full bg-emerald-700 px-3 py-1 text-white'
            : 'rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800'}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
