import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

const KEYS = ['q', 'category', 'location', 'min', 'max', 'sort'];

/**
 * Filter + sort state lives in the URL, so searches are shareable and
 * the Buy / Rent / Explore pages can pass filters between each other.
 * `fixedType` ('buy' | 'rent' | undefined) locks the transaction type.
 */
export default function useListingFilters(listings, fixedType) {
  const [params, setParams] = useSearchParams();

  const filters = {
    q: params.get('q') || '',
    category: params.get('category') || '',
    location: params.get('location') || '',
    min: params.get('min') || '',
    max: params.get('max') || '',
    sort: params.get('sort') || 'newest',
    type: fixedType || params.get('type') || 'all',
  };

  const setFilter = useCallback(
    (patch) => {
      const next = new URLSearchParams(params);
      Object.entries(patch).forEach(([k, v]) => {
        if (v === '' || v == null || (k === 'sort' && v === 'newest') || (k === 'type' && v === 'all')) next.delete(k);
        else next.set(k, v);
      });
      setParams(next, { replace: true });
    },
    [params, setParams]
  );

  const reset = useCallback(() => {
    const next = new URLSearchParams(params);
    KEYS.forEach((k) => next.delete(k));
    if (!fixedType) next.delete('type');
    setParams(next, { replace: true });
  }, [params, setParams, fixedType]);

  const activeCount = ['q', 'category', 'location', 'min', 'max'].filter((k) => filters[k]).length;

  const results = useMemo(() => {
    const tokens = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    const min = filters.min !== '' ? Number(filters.min) : null;
    const max = filters.max !== '' ? Number(filters.max) : null;

    const out = listings.filter((l) => {
      if (filters.type !== 'all' && l.listingType !== filters.type) return false;
      if (filters.category && l.category !== filters.category) return false;
      if (filters.location && l.city !== filters.location) return false;
      if (min !== null && l.price < min) return false;
      if (max !== null && l.price > max) return false;
      if (tokens.length) {
        const hay = `${l.title} ${l.area} ${l.city} ${l.category} ${l.description}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });

    const sorters = {
      newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
    };
    return out.sort(sorters[filters.sort] || sorters.newest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listings, filters.q, filters.category, filters.location, filters.min, filters.max, filters.sort, filters.type]);

  return { filters, setFilter, reset, results, activeCount, params };
}
