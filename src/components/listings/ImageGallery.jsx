import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';

export default function ImageGallery({ images, title, category }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (d) => setIndex((i) => (i + d + count) % count);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-100 sm:aspect-[16/10]">
        <SmartImage src={images[index]} alt={`${title} — photo ${index + 1}`} category={category} className="h-full w-full object-cover" />
        {count > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow hover:bg-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow hover:bg-white"
            >
              <ChevronRight size={20} />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-ink-900/75 px-3 py-1 text-xs font-semibold text-white">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                i === index ? 'border-brand-600' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <SmartImage src={src} alt="" category={category} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
