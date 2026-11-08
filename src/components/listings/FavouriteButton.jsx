import { Heart } from 'lucide-react';
import { useFavourites } from '../../context/FavouritesContext';

export default function FavouriteButton({ listingId, variant = 'icon' }) {
  const { isFavourite, toggle } = useFavourites();
  const active = isFavourite(listingId);

  const handle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(listingId);
  };

  if (variant === 'full') {
    return (
      <button onClick={handle} aria-pressed={active} className="btn-outline">
        <Heart size={17} className={active ? 'fill-brand-600 text-brand-600' : ''} />
        {active ? 'Saved' : 'Save'}
      </button>
    );
  }

  return (
    <button
      onClick={handle}
      aria-pressed={active}
      aria-label={active ? 'Remove from favourites' : 'Save to favourites'}
      className="grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
    >
      <Heart size={18} className={active ? 'fill-brand-600 text-brand-600' : 'text-ink-700'} />
    </button>
  );
}
