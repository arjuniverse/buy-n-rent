import { useNavigate } from 'react-router-dom';

const OPTIONS = [
  { value: 'all', label: 'All', path: '/explore' },
  { value: 'buy', label: 'Buy', path: '/buy' },
  { value: 'rent', label: 'Rent', path: '/rent' },
];

/** Switches between Explore / Buy / Rent while keeping the current search filters. */
export default function TypeToggle({ value, params }) {
  const navigate = useNavigate();

  const go = (opt) => {
    const next = new URLSearchParams(params);
    next.delete('type');
    const qs = next.toString();
    navigate(`${opt.path}${qs ? `?${qs}` : ''}`);
  };

  return (
    <div className="inline-flex rounded-xl bg-ink-100 p-1" role="tablist" aria-label="Listing type">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          role="tab"
          aria-selected={value === opt.value}
          onClick={() => go(opt)}
          className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
            value === opt.value ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
