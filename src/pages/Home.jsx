import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import ListingSection from '../components/home/ListingSection';
import HowItWorks from '../components/home/HowItWorks';
import { useListings } from '../context/ListingsContext';

export default function Home() {
  const { listings } = useListings();
  const available = listings.filter((l) => l.status === 'available');

  const featuredProperties = available.filter((l) => l.categoryGroup === 'property' && l.featured).slice(0, 4);
  const popularProducts = available.filter((l) => l.categoryGroup === 'item' && l.popular).slice(0, 4);
  const recent = [...available].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ListingSection
        title="Featured properties"
        subtitle="Hand-picked homes and spaces to buy or rent."
        listings={featuredProperties}
        to="/explore?category=apartments"
        linkLabel="Browse properties"
      />
      <ListingSection
        title="Popular products"
        subtitle="What people are buying and renting right now."
        listings={popularProducts}
        to="/explore?category=electronics"
        linkLabel="Browse products"
        tone="grey"
      />
      <ListingSection title="Recently added" subtitle="Fresh listings, newest first." listings={recent} to="/explore" linkLabel="See all listings" />
      <HowItWorks />

      <section className="container-page mt-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ink-900 px-8 py-12 sm:flex-row sm:items-center sm:px-14">
          <div>
            <h2 className="text-3xl font-extrabold text-white">Got something to sell or rent out?</h2>
            <p className="mt-2 max-w-lg text-ink-300">Create a listing with photos in a few minutes and start hearing from interested people.</p>
          </div>
          <Link to="/add-listing" className="btn-primary btn-lg shrink-0">
            Create a listing <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
