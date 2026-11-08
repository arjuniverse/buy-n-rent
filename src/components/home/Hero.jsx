import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import SearchBar from '../listings/SearchBar';
import SmartImage from '../ui/SmartImage';

export default function Hero() {
  return (
    <section className="bg-ink-50">
      <div className="container-page grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-ink-700 shadow-card">
            <BadgeCheck size={15} className="text-brand-600" /> Homes, offices and everyday things
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Buy it. Rent it.
            <br />
            <span className="text-brand-600">Sell it.</span> All in one place.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600">
            From a 2 BHK in Indiranagar to a camera for the weekend, find what you need near you, or list your own in minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/explore" className="btn-primary btn-lg">
              Start exploring <ArrowRight size={18} />
            </Link>
            <Link to="/add-listing" className="btn-outline btn-lg">List something</Link>
          </div>
          <dl className="mt-10 flex gap-10">
            {[
              ['10', 'Categories'],
              ['7', 'Cities'],
              ['Day to month', 'Rental periods'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl font-extrabold text-ink-900">{v}</dt>
                <dd className="text-sm text-ink-500">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden lg:block">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card-hover">
            <SmartImage
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
              alt="Modern villa with a garden"
              category="villas"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -left-8 bottom-10 w-64 rounded-2xl bg-white p-4 shadow-card-hover">
            <p className="text-xs font-semibold text-ink-500">Just listed · Sarjapur Road</p>
            <p className="mt-1 font-bold text-ink-900">4 BHK Luxury Villa</p>
            <p className="text-lg font-extrabold text-brand-600">₹3.2 Cr</p>
          </div>
        </div>
      </div>

      <div className="container-page -mb-12 pb-0">
        <SearchBar />
      </div>
    </section>
  );
}
