import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, LayoutGrid } from 'lucide-react';
import { PROPERTY_CATEGORIES, ITEM_CATEGORIES, CITIES } from '../../data/categories';

/** Landing-page search: Buy / Rent tab + keyword + location + category, routed to the matching page. */
export default function SearchBar() {
  const navigate = useNavigate();
  const [type, setType] = useState('buy');
  const [q, setQ] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (location) params.set('location', location);
    if (category) params.set('category', category);
    const qs = params.toString();
    navigate(`/${type}${qs ? `?${qs}` : ''}`);
  };

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-3 shadow-card-hover ring-1 ring-ink-100" role="search">
      <div className="mb-3 flex gap-1 px-1">
        {['buy', 'rent'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={`rounded-full px-5 py-1.5 text-sm font-bold capitalize transition ${
              type === t ? 'bg-ink-900 text-white' : 'text-ink-500 hover:bg-ink-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-2 md:grid-cols-[1.6fr_1fr_1fr_auto]">
        <label className="flex items-center gap-3 rounded-2xl bg-ink-50 px-4 py-3">
          <Search size={18} className="shrink-0 text-ink-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try “2 BHK”, “camera”, “sofa”…"
            aria-label="Search keyword"
            className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-400"
          />
        </label>
        <label className="flex items-center gap-3 rounded-2xl bg-ink-50 px-4 py-3">
          <MapPin size={18} className="shrink-0 text-ink-400" />
          <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Location" className="w-full bg-transparent text-sm text-ink-900 outline-none">
            <option value="">Any city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 rounded-2xl bg-ink-50 px-4 py-3">
          <LayoutGrid size={18} className="shrink-0 text-ink-400" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className="w-full bg-transparent text-sm text-ink-900 outline-none">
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
        </label>
        <button type="submit" className="btn-primary px-8 py-3.5">
          <Search size={17} /> Search
        </button>
      </div>
    </form>
  );
}
