import { Link } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Buy N Rent home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
        <ArrowLeftRight size={19} strokeWidth={2.4} />
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}>
        Buy <span className="text-brand-500">N</span> Rent
      </span>
    </Link>
  );
}
