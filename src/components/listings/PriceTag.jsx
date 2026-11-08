import { formatListingPrice } from '../../utils/format';

export default function PriceTag({ listing, size = 'md' }) {
  const { amount, period } = formatListingPrice(listing);
  const big = size === 'lg';
  return (
    <p className="flex items-baseline gap-0.5">
      <span className={`font-extrabold text-ink-900 ${big ? 'text-3xl' : 'text-lg'}`}>{amount}</span>
      {period && <span className={`font-medium text-ink-500 ${big ? 'text-base' : 'text-sm'}`}>{period}</span>}
    </p>
  );
}
