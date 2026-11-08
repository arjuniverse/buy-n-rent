import { RotateCcw } from 'lucide-react';
import { PROPERTY_CATEGORIES, ITEM_CATEGORIES, CITIES } from '../../data/categories';

const PRESETS = {
  buy: [
    { label: 'Under ₹1 L', min: '', max: '100000' },
    { label: '₹1 L – ₹50 L', min: '100000', max: '5000000' },
    { label: '₹50 L – ₹2 Cr', min: '5000000', max: '20000000' },
    { label: 'Above ₹2 Cr', min: '20000000', max: '' },
  ],
  rent: [
    { label: 'Under ₹2,000', min: '', max: '2000' },
    { label: '₹2,000 – ₹30,000', min: '2000', max: '30000' },
    { label: '₹30,000 – ₹60,000', min: '30000', max: '60000' },
    { label: 'Above ₹60,000', min: '60000', max: '' },
  ],
};

export default function FilterPanel({ filters, setFilter, reset, activeCount, type }) {
  const presets = PRESETS[type];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Filters</h2>
        {activeCount > 0 && (
          <button onClick={reset} className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
            <RotateCcw size={14} /> Reset ({activeCount})
          </button>
        )}
      </div>

      <div>
        <label htmlFor="f-category" className="label">Category</label>
        <select id="f-category" className="input" value={filters.category} onChange={(e) => setFilter({ category: e.target.value })}>
          <option value="">All categories</option>
          <optgroup label="Properties">
            {PROPERTY_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </optgroup>
          <optgroup label="Everyday items">
            {ITEM_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label htmlFor="f-location" className="label">Location</label>
        <select id="f-location" className="input" value={filters.location} onChange={(e) => setFilter({ location: e.target.value })}>
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <span className="label">Price range (₹)</span>
        <div className="grid grid-cols-2 gap-2">
          <input
            aria-label="Minimum price"
            type="number" min="0" inputMode="numeric" placeholder="Min"
            className="input" value={filters.min}
            onChange={(e) => setFilter({ min: e.target.value })}
          />
          <input
            aria-label="Maximum price"
            type="number" min="0" inputMode="numeric" placeholder="Max"
            className="input" value={filters.max}
            onChange={(e) => setFilter({ max: e.target.value })}
          />
        </div>
        {presets ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => {
              const active = filters.min === p.min && filters.max === p.max;
              return (
                <button
                  key={p.label}
                  onClick={() => setFilter(active ? { min: '', max: '' } : { min: p.min, max: p.max })}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-ink-200 text-ink-600 hover:bg-ink-50'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-2 text-xs text-ink-500">Choose Buy or Rent for quick price ranges.</p>
        )}
      </div>
    </div>
  );
}
