export type SortOrder = 'featured' | 'low' | 'high';

const ORDERS: SortOrder[] = ['featured', 'low', 'high'];
const LABELS: Record<SortOrder, string> = {
  featured: 'Featured',
  low: 'Price low to high',
  high: 'Price high to low',
};

type SortButtonsProps = {
  selected: SortOrder;
  onSort: (order: SortOrder) => void;
};

export function SortButtons({ selected, onSort }: SortButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group"
      aria-label="Sort">
      {ORDERS.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === selected}
          onClick={() => onSort(o)}
          className={o === selected
            ? 'rounded-full bg-emerald-700 px-3 py-1 text-white'
            : 'rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800'}
        >
          {LABELS[o]}
        </button>
      ))}
    </div>
  );
}
