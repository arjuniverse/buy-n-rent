import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarDays, Heart, LayoutDashboard, List, Plus, Receipt, Settings, Trash2, Check, Loader2 } from 'lucide-react';
import ListingGrid from '../components/listings/ListingGrid';
import EmptyState from '../components/ui/EmptyState';
import FormField from '../components/ui/FormField';
import SmartImage from '../components/ui/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useFavourites } from '../context/FavouritesContext';
import { useListings } from '../context/ListingsContext';
import { bookingRequests, purchaseHistory } from '../data/dashboard';
import { CITIES, CATEGORY_BY_ID } from '../data/categories';
import { formatINR, formatListingPrice, initials } from '../utils/format';
import { isIndianPhone } from '../utils/validators';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'listings', label: 'My listings', icon: List },
  { id: 'favourites', label: 'Favourites', icon: Heart },
  { id: 'bookings', label: 'Booking requests', icon: CalendarDays },
  { id: 'purchases', label: 'Purchase history', icon: Receipt },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const BOOKING_STYLE = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-emerald-50 text-emerald-700',
  declined: 'bg-red-50 text-red-700',
};

function Stat({ label, value, to }) {
  return (
    <Link to={to} className="card block p-5 transition hover:shadow-card-hover">
      <p className="text-3xl font-extrabold text-ink-900">{value}</p>
      <p className="mt-1 text-sm text-ink-500">{label}</p>
    </Link>
  );
}

function Overview({ user, myListings, favCount, go }) {
  return (
    <div className="space-y-8">
      <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-ink-900 text-2xl font-extrabold text-white">{initials(user.name)}</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-extrabold">{user.name}</h2>
          <p className="truncate text-ink-500">{user.email}</p>
          <p className="mt-1 text-sm text-ink-500">{user.city || 'Bengaluru'} · Member since {user.joined || '2026'}{user.phone ? ` · +91 ${user.phone}` : ''}</p>
        </div>
        <button onClick={() => go('settings')} className="btn-outline">Edit profile</button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Active listings" value={myListings.length} to="/dashboard?tab=listings" />
        <Stat label="Saved favourites" value={favCount} to="/dashboard?tab=favourites" />
        <Stat label="Booking requests" value={bookingRequests.length} to="/dashboard?tab=bookings" />
        <Stat label="Purchases" value={purchaseHistory.length} to="/dashboard?tab=purchases" />
      </div>

      <div className="rounded-2xl bg-ink-50 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold">Have something to sell or rent?</h3>
          <p className="mt-1 text-sm text-ink-500">Add a listing and start receiving requests.</p>
        </div>
        <Link to="/add-listing" className="btn-primary mt-4 sm:mt-0"><Plus size={17} /> Create listing</Link>
      </div>
    </div>
  );
}

function MyListings({ items, onRemove }) {
  if (!items.length)
    return (
      <EmptyState
        icon={List}
        title="You have not listed anything yet"
        text="Listings you create will appear here, and you can remove them anytime."
        action={<Link to="/add-listing" className="btn-primary"><Plus size={17} /> Create your first listing</Link>}
      />
    );
  return (
    <ul className="space-y-4">
      {items.map((l) => {
        const { amount, period } = formatListingPrice(l);
        return (
          <li key={l.id} className="card flex gap-4 p-3 sm:p-4">
            <Link to={`/listing/${l.id}`} className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-ink-100 sm:h-28 sm:w-40">
              <SmartImage src={l.images[0]} alt={l.title} category={l.category} className="h-full w-full object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <Link to={`/listing/${l.id}`} className="line-clamp-1 font-bold text-ink-900 hover:text-brand-600">{l.title}</Link>
                <p className="text-sm text-ink-500">{CATEGORY_BY_ID[l.category]?.label} · {l.area}, {l.city}</p>
                <p className="mt-1 font-extrabold text-ink-900">{amount}<span className="text-sm font-medium text-ink-500">{period}</span></p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">Live</span>
                <button onClick={() => onRemove(l.id)} className="ml-auto flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700" aria-label={`Delete ${l.title}`}>
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Bookings() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-500">Sample requests, shown to illustrate how rental bookings will appear.</p>
      {bookingRequests.map((b) => (
        <article key={b.id} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <Link to={`/listing/${b.listingId}`} className="font-bold text-ink-900 hover:text-brand-600">{b.title}</Link>
            <p className="text-sm text-ink-500">{b.person} · {b.dates}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-extrabold text-ink-900">{formatINR(b.amount)}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${BOOKING_STYLE[b.status]}`}>{b.status}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function Purchases() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-500">Sample order history.</p>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Item</th>
              <th className="px-5 py-3 font-semibold">Seller</th>
              <th className="px-5 py-3 font-semibold">Date</th>
              <th className="px-5 py-3 text-right font-semibold">Amount</th>
              <th className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {purchaseHistory.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-4 font-semibold text-ink-900"><Link to={`/listing/${p.listingId}`} className="hover:text-brand-600">{p.title}</Link></td>
                <td className="px-5 py-4">{p.seller}</td>
                <td className="px-5 py-4">{p.date}</td>
                <td className="px-5 py-4 text-right font-bold text-ink-900">{formatINR(p.amount)}</td>
                <td className="px-5 py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SettingsPanel({ user, updateProfile }) {
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', city: user.city || 'Bengaluru' });
  const [prefs, setPrefs] = useState({ messages: true, bookings: true, offers: false });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (form.phone && !isIndianPhone(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    setTimeout(() => {
      updateProfile({ name: form.name.trim(), phone: form.phone.trim(), city: form.city });
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    }, 500);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <form onSubmit={save} noValidate className="card space-y-5 p-6">
        <h2 className="text-lg font-bold">Profile</h2>
        <FormField label="Full name" htmlFor="s-name" error={errors.name}>
          <input id="s-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`input ${errors.name ? 'input-error' : ''}`} />
        </FormField>
        <FormField label="Email" htmlFor="s-email" hint="Email cannot be changed in this prototype.">
          <input id="s-email" value={user.email} disabled className="input bg-ink-50 text-ink-500" />
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Mobile number" htmlFor="s-phone" error={errors.phone}>
            <input id="s-phone" value={form.phone} inputMode="numeric" onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="98765 43210" className={`input ${errors.phone ? 'input-error' : ''}`} />
          </FormField>
          <FormField label="City" htmlFor="s-city">
            <select id="s-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input">
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </FormField>
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <><Loader2 size={16} className="animate-spin" /> Saving…</> : saved ? <><Check size={16} /> Saved</> : 'Save changes'}
        </button>
      </form>

      <section className="card p-6">
        <h2 className="text-lg font-bold">Notifications</h2>
        <ul className="mt-4 divide-y divide-ink-100">
          {[
            ['messages', 'New messages', 'When a buyer or seller writes to you'],
            ['bookings', 'Booking requests', 'When someone asks to rent your listing'],
            ['offers', 'Offers and tips', 'Occasional product news'],
          ].map(([key, title, sub]) => (
            <li key={key} className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="font-semibold text-ink-900">{title}</p>
                <p className="text-sm text-ink-500">{sub}</p>
              </div>
              <button
                role="switch"
                aria-checked={prefs[key]}
                aria-label={title}
                onClick={() => setPrefs({ ...prefs, [key]: !prefs[key] })}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${prefs[key] ? 'bg-brand-600' : 'bg-ink-300'}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${prefs[key] ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function Dashboard() {
  const { user, updateProfile } = useAuth();
  const { ids } = useFavourites();
  const { listings, userListings, removeListing } = useListings();
  const [params, setParams] = useSearchParams();
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'overview';
  const go = (id) => setParams(id === 'overview' ? {} : { tab: id });

  const favourites = listings.filter((l) => ids.includes(l.id));
  const current = TABS.find((t) => t.id === tab);

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Your dashboard</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Dashboard" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => go(id)}
              aria-current={tab === id ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                tab === id ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-100'
              }`}
            >
              <Icon size={18} /> {label}
              {id === 'favourites' && ids.length > 0 && (
                <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${tab === id ? 'bg-white/20' : 'bg-ink-100'}`}>{ids.length}</span>
              )}
            </button>
          ))}
        </nav>

        <section aria-label={current.label} className="min-w-0">
          {tab === 'overview' && <Overview user={user} myListings={userListings} favCount={ids.length} go={go} />}
          {tab === 'listings' && <MyListings items={userListings} onRemove={removeListing} />}
          {tab === 'favourites' &&
            (favourites.length ? (
              <ListingGrid listings={favourites} columns="lg:grid-cols-2 xl:grid-cols-3" />
            ) : (
              <EmptyState
                icon={Heart}
                title="No favourites yet"
                text="Tap the heart on any listing to save it here."
                action={<Link to="/explore" className="btn-primary">Browse listings</Link>}
              />
            ))}
          {tab === 'bookings' && <Bookings />}
          {tab === 'purchases' && <Purchases />}
          {tab === 'settings' && <SettingsPanel user={user} updateProfile={updateProfile} />}
        </section>
      </div>
    </div>
  );
}
