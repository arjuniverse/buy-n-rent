import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { useListings } from '../../context/ListingsContext';

export default function CategoryGrid() {
  const { listings } = useListings();
  const counts = listings.reduce((acc, l) => ({ ...acc, [l.category]: (acc[l.category] || 0) + 1 }), {});

  return (
    <section className="container-page pt-28">
      <div className="mb-8">
        <h2 className="section-title">Popular categories</h2>
        <p className="mt-2 text-ink-500">Properties and everyday items, available to buy or rent.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map(({ id, label, icon: Icon, group }) => (
          <Link
            key={id}
            to={`/explore?category=${id}`}
            className="group card flex flex-col items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-100 text-ink-800 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon size={24} />
            </span>
            <div>
              <h3 className="font-bold text-ink-900">{label}</h3>
              <p className="text-sm text-ink-500">
                {counts[id] || 0} listing{counts[id] === 1 ? '' : 's'} · {group === 'property' ? 'Property' : 'Item'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
