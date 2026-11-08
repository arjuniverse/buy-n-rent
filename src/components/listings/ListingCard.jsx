import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Ruler } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import FavouriteButton from './FavouriteButton';
import PriceTag from './PriceTag';
import { CATEGORY_BY_ID } from '../../data/categories';
import { timeAgo } from '../../utils/format';

const STATUS_STYLE = {
  booked: 'bg-amber-100 text-amber-800',
  sold: 'bg-ink-800 text-white',
};
const STATUS_LABEL = { booked: 'Currently rented', sold: 'Sold' };

export default function ListingCard({ listing }) {
  const cat = CATEGORY_BY_ID[listing.category];
  const unavailable = listing.status !== 'available';
  const isRent = listing.listingType === 'rent';

  return (
    <article className="group card overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <Link to={`/listing/${listing.id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
          <SmartImage
            src={listing.images[0]}
            alt={listing.title}
            category={listing.category}
            className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${unavailable ? 'opacity-70' : ''}`}
          />
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
              isRent ? 'bg-ink-900 text-white' : 'bg-white text-ink-900'
            }`}
          >
            {isRent ? 'For rent' : 'For sale'}
          </span>
          {unavailable && (
            <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[listing.status]}`}>
              {STATUS_LABEL[listing.status]}
            </span>
          )}
          <div className="absolute right-3 top-3">
            <FavouriteButton listingId={listing.id} />
          </div>
        </div>

        <div className="p-4">
          <PriceTag listing={listing} />
          <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-[15px] font-semibold leading-snug text-ink-800">{listing.title}</h3>

          <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">
              {listing.area}, {listing.city}
            </span>
          </p>

          <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3 text-xs text-ink-500">
            <span className="flex items-center gap-3">
              {listing.specs.bedrooms && (
                <span className="flex items-center gap-1">
                  <BedDouble size={14} /> {listing.specs.bedrooms} BHK
                </span>
              )}
              {listing.specs.area && listing.categoryGroup === 'property' && (
                <span className="flex items-center gap-1">
                  <Ruler size={14} /> {listing.specs.area} sq ft
                </span>
              )}
              {listing.categoryGroup === 'item' && <span>{cat?.label}</span>}
            </span>
            <span>{timeAgo(listing.createdAt)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
