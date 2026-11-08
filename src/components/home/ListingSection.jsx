import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ListingGrid from '../listings/ListingGrid';

export default function ListingSection({ title, subtitle, listings, to, linkLabel = 'View all', tone = 'white' }) {
  if (!listings.length) return null;
  return (
    <section className={tone === 'grey' ? 'mt-20 bg-ink-50 py-16' : 'mt-20'}>
      <div className="container-page">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="mt-2 text-ink-500">{subtitle}</p>}
          </div>
          <Link to={to} className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 sm:flex">
            {linkLabel} <ArrowRight size={16} />
          </Link>
        </div>
        <ListingGrid listings={listings} columns="lg:grid-cols-4" />
        <Link to={to} className="btn-outline mt-6 w-full sm:hidden">{linkLabel}</Link>
      </div>
    </section>
  );
}
