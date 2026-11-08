import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BadgeCheck, ChevronRight, Clock, MapPin, MessageCircle, Phone, Share2, Star, PackageX } from 'lucide-react';
import ImageGallery from '../components/listings/ImageGallery';
import PriceTag from '../components/listings/PriceTag';
import FavouriteButton from '../components/listings/FavouriteButton';
import ListingGrid from '../components/listings/ListingGrid';
import ContactSellerModal from '../components/listings/ContactSellerModal';
import EmptyState from '../components/ui/EmptyState';
import { useListings } from '../context/ListingsContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORY_BY_ID, SPEC_LABELS, formatSpec } from '../data/categories';
import { initials, timeAgo } from '../utils/format';

const STATUS = {
  available: { label: 'Available', cls: 'bg-emerald-50 text-emerald-700' },
  booked: { label: 'Currently rented', cls: 'bg-amber-50 text-amber-700' },
  sold: { label: 'Sold', cls: 'bg-ink-100 text-ink-700' },
};

export default function ListingDetails() {
  const { id } = useParams();
  const { listings, getById } = useListings();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const listing = getById(id);

  const related = useMemo(() => {
    if (!listing) return [];
    const others = listings.filter((l) => l.id !== listing.id);
    const score = (l) => (l.category === listing.category ? 2 : 0) + (l.categoryGroup === listing.categoryGroup ? 1 : 0) + (l.city === listing.city ? 0.5 : 0);
    return others.sort((a, b) => score(b) - score(a)).slice(0, 4);
  }, [listings, listing]);

  if (!listing) {
    return (
      <div className="container-page py-20">
        <EmptyState
          icon={PackageX}
          title="This listing could not be found"
          text="It may have been removed, or the link is incorrect."
          action={<Link to="/explore" className="btn-primary">Browse listings</Link>}
        />
      </div>
    );
  }

  const cat = CATEGORY_BY_ID[listing.category];
  const isRent = listing.listingType === 'rent';
  const status = STATUS[listing.status] || STATUS.available;
  const unavailable = listing.status !== 'available';
  const specs = Object.entries(listing.specs || {}).filter(([, v]) => v !== '' && v != null);

  const contact = () => {
    if (!user) return navigate('/login', { state: { from: `/listing/${listing.id}` } });
    setContactOpen(true);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  return (
    <div className="container-page py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
        <Link to="/" className="hover:text-ink-900">Home</Link>
        <ChevronRight size={14} />
        <Link to={isRent ? '/rent' : '/buy'} className="hover:text-ink-900">{isRent ? 'Rent' : 'Buy'}</Link>
        <ChevronRight size={14} />
        <Link to={`/explore?category=${listing.category}`} className="hover:text-ink-900">{cat?.label}</Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0">
          <ImageGallery images={listing.images} title={listing.title} category={listing.category} />

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${isRent ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-900'}`}>
                {isRent ? 'For rent' : 'For sale'}
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${status.cls}`}>{status.label}</span>
              <span className="rounded-full bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-600">{cat?.label}</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{listing.title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-ink-500">
              <span className="flex items-center gap-1.5"><MapPin size={16} /> {listing.area}, {listing.city}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> Posted {timeAgo(listing.createdAt).toLowerCase()}</span>
            </p>
          </div>

          <section className="mt-10">
            <h2 className="text-xl font-bold">About this listing</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-600">{listing.description}</p>
          </section>

          {specs.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-bold">Specifications</h2>
              <dl className="mt-4 grid overflow-hidden rounded-2xl border border-ink-100 sm:grid-cols-2">
                {specs.map(([k, v], i) => (
                  <div key={k} className={`flex justify-between gap-4 px-5 py-3.5 text-sm ${i % 4 < 2 ? 'bg-ink-50/70' : 'bg-white'}`}>
                    <dt className="text-ink-500">{SPEC_LABELS[k] || k}</dt>
                    <dd className="text-right font-semibold text-ink-900">{formatSpec(k, v)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 bg-white px-5 py-3.5 text-sm">
                  <dt className="text-ink-500">Listing ID</dt>
                  <dd className="font-semibold uppercase text-ink-900">{listing.id}</dd>
                </div>
              </dl>
            </section>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="text-sm font-semibold text-ink-500">{isRent ? 'Rental price' : 'Asking price'}</p>
            <PriceTag listing={listing} size="lg" />
            {isRent && <p className="mt-1 text-xs text-ink-500">Security deposit as agreed with the seller.</p>}

            <button onClick={contact} disabled={unavailable} className="btn-primary btn-lg mt-6 w-full">
              <MessageCircle size={18} /> {unavailable ? status.label : 'Contact seller'}
            </button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <FavouriteButton listingId={listing.id} variant="full" />
              <button onClick={share} className="btn-outline">
                <Share2 size={16} /> {copied ? 'Link copied' : 'Share'}
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-sm font-semibold text-ink-500">Listed by</h2>
            <div className="mt-4 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-900 text-lg font-bold text-white">{initials(listing.seller.name)}</span>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 truncate font-bold text-ink-900">
                  {listing.seller.name}
                  {listing.seller.verified && <BadgeCheck size={17} className="shrink-0 text-brand-600" aria-label="Verified" />}
                </p>
                <p className="text-sm text-ink-500">{listing.seller.type} · Member since {listing.seller.memberSince}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4 border-t border-ink-100 pt-4 text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-ink-900">
                <Star size={15} className="fill-amber-400 text-amber-400" /> {listing.seller.rating.toFixed(1)}
              </span>
              <span className="text-ink-500">{listing.seller.reviews} reviews</span>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink-500"><Clock size={15} /> {listing.seller.responseTime}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-ink-400"><Phone size={15} /> Phone shared after you message the seller</p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title mb-8">Related listings</h2>
          <ListingGrid listings={related} columns="lg:grid-cols-4" />
        </section>
      )}

      <ContactSellerModal open={contactOpen} onClose={() => setContactOpen(false)} listing={listing} />
    </div>
  );
}
