import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo';

const COLUMNS = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Buy', to: '/buy' },
      { label: 'Rent', to: '/rent' },
      { label: 'Explore all', to: '/explore' },
      { label: 'Sell or list', to: '/add-listing' },
    ],
  },
  {
    title: 'Properties',
    links: [
      { label: 'Apartments', to: '/explore?category=apartments' },
      { label: 'Houses', to: '/explore?category=houses' },
      { label: 'Villas', to: '/explore?category=villas' },
      { label: 'Commercial', to: '/explore?category=commercial' },
      { label: 'Plots', to: '/explore?category=plots' },
    ],
  },
  {
    title: 'Everyday items',
    links: [
      { label: 'Electronics', to: '/explore?category=electronics' },
      { label: 'Furniture', to: '/explore?category=furniture' },
      { label: 'Vehicles', to: '/explore?category=vehicles' },
      { label: 'Appliances', to: '/explore?category=appliances' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Sign up', to: '/signup' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Messages', to: '/messages' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink-900 text-ink-300">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_2.6fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            India's marketplace to buy, rent and sell homes, offices and everyday things, all in one place.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li className="flex items-center gap-2.5"><MapPin size={16} className="text-ink-500" /> Bengaluru, Karnataka</li>
            <li className="flex items-center gap-2.5"><Mail size={16} className="text-ink-500" /> hello@buynrent.example</li>
            <li className="flex items-center gap-2.5"><Phone size={16} className="text-ink-500" /> +91 80 4000 0000</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-ink-400 transition hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Buy N Rent. A frontend prototype; listings and sellers are sample data.</p>
          <p>Made in India · All prices in ₹ INR</p>
        </div>
      </div>
    </footer>
  );
}
