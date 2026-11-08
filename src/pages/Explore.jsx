import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import ListingGrid from '../components/listings/ListingGrid';
import FilterPanel from '../components/listings/FilterPanel';
import TypeToggle from '../components/listings/TypeToggle';
import EmptyState from '../components/ui/EmptyState';
import useListingFilters from '../hooks/useListingFilters';
import { useListings } from '../context/ListingsContext';

const COPY = {
  all: { title: 'Explore the marketplace', sub: 'Every property and item, available to buy or rent.' },
  buy: { title: 'Buy', sub: 'Properties and items available for purchase.' },
  rent: { title: 'Rent', sub: 'Properties and items available to rent, priced per day, week or month.' },
};

/** One page component powers Explore (all), Buy and Rent via the `mode` prop. */
export default function Explore({ mode = 'all' }) {
  const { listings } = useListings();
  const fixedType = mode === 'all' ? undefined : mode;
  const { filters, setFilter, reset, results, activeCount, params } = useListingFilters(listings, fixedType);
  const [showFilters, setShowFilters] = useState(false);
  const copy = COPY[mode];

  return (
    <div className="container-page py-10">
      <header className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{copy.title}</h1>
          <p className="mt-2 text-ink-500">{copy.sub}</p>
        </div>
        <TypeToggle value={mode} params={params} />
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-xl border border-ink-200 bg-white px-4 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20">
          <Search size={18} className="text-ink-400" />
          <input
            value={filters.q}
            onChange={(e) => setFilter({ q: e.target.value })}
            placeholder="Search by keyword, area or category…"
            aria-label="Search listings"
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-ink-400"
          />
          {filters.q && (
            <button onClick={() => setFilter({ q: '' })} aria-label="Clear search" className="text-ink-400 hover:text-ink-700">
              <X size={16} />
            </button>
          )}
        </label>

        <div className="flex gap-3">
          <button onClick={() => setShowFilters(true)} className="btn-outline flex-1 lg:hidden">
            <SlidersHorizontal size={16} /> Filters{activeCount > 0 && ` (${activeCount})`}
          </button>
          <select
            aria-label="Sort listings"
            value={filters.sort}
            onChange={(e) => setFilter({ sort: e.target.value })}
            className="input w-auto min-w-[10rem] flex-1 sm:flex-none"
          >
            <option value="newest">Newest first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-24 p-5">
            <FilterPanel filters={filters} setFilter={setFilter} reset={reset} activeCount={activeCount} type={fixedType} />
          </div>
        </aside>

        <section aria-live="polite">
          <p className="mb-4 text-sm font-semibold text-ink-600">
            {results.length} listing{results.length === 1 ? '' : 's'} found
          </p>
          {results.length ? (
            <ListingGrid listings={results} columns="lg:grid-cols-2 xl:grid-cols-3" />
          ) : (
            <EmptyState
              icon={SearchX}
              title="No listings match your search"
              text="Try removing a filter, widening the price range or searching with different keywords."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <button onClick={reset} className="btn-primary">Clear all filters</button>
                  <Link to="/add-listing" className="btn-outline">List something yourself</Link>
                </div>
              }
            />
          )}
        </section>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-ink-900/50" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white p-6">
            <div className="mb-4 flex justify-end">
              <button onClick={() => setShowFilters(false)} className="rounded-lg p-1.5 hover:bg-ink-100" aria-label="Close filters">
                <X size={20} />
              </button>
            </div>
            <FilterPanel filters={filters} setFilter={setFilter} reset={reset} activeCount={activeCount} type={fixedType} />
            <button onClick={() => setShowFilters(false)} className="btn-primary mt-6 w-full">
              Show {results.length} result{results.length === 1 ? '' : 's'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
