const inr = new Intl.NumberFormat('en-IN');

export const formatINR = (n) => `₹${inr.format(Math.round(Number(n) || 0))}`;

const trim = (n) => n.toFixed(2).replace(/\.?0+$/, '');

/** Compact Indian notation: ₹1.45 Cr, ₹68 L. */
export function formatCompactINR(n) {
  if (n >= 1e7) return `₹${trim(n / 1e7)} Cr`;
  if (n >= 1e5) return `₹${trim(n / 1e5)} L`;
  return formatINR(n);
}

/** Price text for a listing. Rentals get a period suffix. */
export function formatListingPrice(listing) {
  if (listing.listingType === 'rent') {
    return { amount: formatINR(listing.price), period: `/${listing.pricePeriod || 'month'}` };
  }
  const compact = listing.categoryGroup === 'property' && listing.price >= 1e5;
  return { amount: compact ? formatCompactINR(listing.price) : formatINR(listing.price), period: '' };
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} wk ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
