import { Search, MessageSquare, KeyRound, Tag } from 'lucide-react';

const STEPS = [
  { icon: Search, title: 'Search', text: 'Filter by category, city and price to find exactly what you are after.' },
  { icon: MessageSquare, title: 'Connect', text: 'Message the seller, ask questions and agree on a time to view or pick up.' },
  { icon: KeyRound, title: 'Buy or rent', text: 'Buy outright, or rent by the day, week or month. You decide what suits you.' },
  { icon: Tag, title: 'List your own', text: 'Add photos and details, set your price and reach buyers and renters nearby.' },
];

export default function HowItWorks() {
  return (
    <section className="container-page mt-24">
      <div className="mx-auto mb-12 max-w-xl text-center">
        <h2 className="section-title">How Buy N Rent works</h2>
        <p className="mt-2 text-ink-500">Four simple steps, whether you are buying, renting or selling.</p>
      </div>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="card relative p-6">
            <span className="absolute right-5 top-4 text-5xl font-extrabold text-ink-100">{i + 1}</span>
            <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <Icon size={24} />
            </span>
            <h3 className="relative mt-5 text-lg font-bold">{title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
