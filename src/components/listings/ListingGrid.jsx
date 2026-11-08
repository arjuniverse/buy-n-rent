import ListingCard from './ListingCard';

export default function ListingGrid({ listings, columns = 'lg:grid-cols-3 xl:grid-cols-4' }) {
  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${columns}`}>
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}
