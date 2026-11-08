import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import FormField from '../components/ui/FormField';
import SmartImage from '../components/ui/SmartImage';
import useForm from '../hooks/useForm';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingsContext';
import { CATEGORY_BY_ID, CITIES, PROPERTY_CATEGORIES, ITEM_CATEGORIES, RENT_PERIODS } from '../data/categories';
import { fileToDataUrl } from '../utils/images';
import { validateListing } from '../utils/validators';

const MAX_IMAGES = 6;
const MAX_FILE_MB = 8;

export default function AddListing() {
  const { user } = useAuth();
  const { addListing } = useListings();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [images, setImages] = useState([]);
  const [imageError, setImageError] = useState('');
  const [busy, setBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const initial = { title: '', category: '', listingType: 'buy', price: '', pricePeriod: 'month', city: 'Bengaluru', area: '', description: '', specs: {} };
  const form = useForm(initial, () => ({}));
  const { values, set } = form;

  const specFields = values.category ? CATEGORY_BY_ID[values.category].specFields : [];
  // Validation needs the live image count and spec fields, so it runs here rather than inside useForm.
  const allErrors = validateListing(values, specFields, images.length);
  const [touched, setTouched] = useState({});
  const show = (k) => (attempted || touched[k] ? allErrors[k] : undefined);
  const touch = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const control = (name) => ({
    id: name,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    onBlur: () => touch(name),
    'aria-invalid': !!show(name),
    'aria-describedby': show(name) ? `${name}-error` : undefined,
    className: `input ${show(name) ? 'input-error' : ''}`,
  });

  const setSpec = (key, value) => set('specs', { ...values.specs, [key]: value });

  const changeCategory = (e) => {
    set('category', e.target.value);
    set('specs', {}); // spec fields differ per category
  };

  const addFiles = async (fileList) => {
    const files = Array.from(fileList);
    if (!files.length) return;
    setImageError('');
    const room = MAX_IMAGES - images.length;
    if (room <= 0) return setImageError(`You can add up to ${MAX_IMAGES} photos.`);

    const valid = [];
    for (const f of files.slice(0, room)) {
      if (!f.type.startsWith('image/')) {
        setImageError('Only image files (JPG, PNG, WebP) are allowed.');
        continue;
      }
      if (f.size > MAX_FILE_MB * 1024 * 1024) {
        setImageError(`Each photo must be under ${MAX_FILE_MB} MB.`);
        continue;
      }
      valid.push(f);
    }
    if (files.length > room) setImageError(`Only ${MAX_IMAGES} photos are allowed; extra files were skipped.`);

    setBusy(true);
    try {
      const urls = await Promise.all(valid.map((f) => fileToDataUrl(f)));
      setImages((prev) => [...prev, ...urls]);
    } catch {
      setImageError('One of the files could not be read as an image.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const submit = (e) => {
    e.preventDefault();
    setAttempted(true);
    if (Object.keys(allErrors).length) {
      const first = document.querySelector('[aria-invalid="true"], [data-invalid="true"]');
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setSubmitting(true);
    const specs = Object.fromEntries(Object.entries(values.specs).filter(([, v]) => String(v).trim() !== ''));
    const listing = addListing(
      {
        title: values.title.trim(),
        category: values.category,
        listingType: values.listingType,
        price: Number(values.price),
        pricePeriod: values.listingType === 'rent' ? values.pricePeriod : null,
        area: values.area.trim(),
        city: values.city,
        description: values.description.trim(),
        images,
        specs,
      },
      user
    );
    setTimeout(() => navigate(`/listing/${listing.id}`), 400);
  };

  const isRent = values.listingType === 'rent';

  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Create a listing</h1>
      <p className="mt-2 text-ink-500">Tell people what you are selling or renting out. Good photos and a clear description get more enquiries.</p>

      <form onSubmit={submit} noValidate className="mt-10 space-y-8">
        <section className="card space-y-5 p-6">
          <h2 className="text-lg font-bold">1. The basics</h2>

          <div>
            <span className="label">I want to</span>
            <div className="grid grid-cols-2 gap-3">
              {[['buy', 'Sell it', 'Sell for a one-time price'], ['rent', 'Rent it out', 'Charge per day, week or month']].map(([val, title, sub]) => (
                <label
                  key={val}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition ${values.listingType === val ? 'border-brand-600 bg-brand-50' : 'border-ink-200 hover:bg-ink-50'}`}
                >
                  <input type="radio" name="listingType" value={val} checked={values.listingType === val} onChange={() => set('listingType', val)} className="sr-only" />
                  <span className="block font-bold text-ink-900">{title}</span>
                  <span className="text-xs text-ink-500">{sub}</span>
                </label>
              ))}
            </div>
          </div>

          <FormField label="Listing title" htmlFor="title" error={show('title')} hint="e.g. 2 BHK apartment near Indiranagar metro">
            <input {...control('title')} maxLength={90} placeholder="Give your listing a clear title" />
          </FormField>

          <FormField label="Category" htmlFor="category" error={show('category')}>
            <select {...control('category')} onChange={changeCategory}>
              <option value="">Select a category</option>
              <optgroup label="Properties">
                {PROPERTY_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </optgroup>
              <optgroup label="Everyday items">
                {ITEM_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </optgroup>
            </select>
          </FormField>

          <div className={`grid gap-5 ${isRent ? 'sm:grid-cols-2' : ''}`}>
            <FormField label={isRent ? 'Rent (₹)' : 'Price (₹)'} htmlFor="price" error={show('price')}>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-ink-500">₹</span>
                <input {...control('price')} type="number" min="1" inputMode="numeric" placeholder="0" className={`input pl-8 ${show('price') ? 'input-error' : ''}`} />
              </div>
            </FormField>
            {isRent && (
              <FormField label="Rental period" htmlFor="pricePeriod" error={show('pricePeriod')}>
                <select {...control('pricePeriod')}>
                  {RENT_PERIODS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </FormField>
            )}
          </div>
        </section>

        <section className="card space-y-5 p-6">
          <h2 className="text-lg font-bold">2. Location</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="City" htmlFor="city" error={show('city')}>
              <select {...control('city')}>
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Area / locality" htmlFor="area" error={show('area')}>
              <input {...control('area')} placeholder="e.g. Indiranagar" />
            </FormField>
          </div>
        </section>

        {values.category && (
          <section className="card space-y-5 p-6">
            <h2 className="text-lg font-bold">3. {CATEGORY_BY_ID[values.category].group === 'property' ? 'Property' : 'Product'} details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {specFields.map((f) => {
                const err = show(`spec_${f.key}`);
                const common = {
                  id: `spec_${f.key}`,
                  value: values.specs[f.key] ?? '',
                  onChange: (e) => setSpec(f.key, e.target.value),
                  onBlur: () => touch(`spec_${f.key}`),
                  'aria-invalid': !!err,
                  className: `input ${err ? 'input-error' : ''}`,
                };
                return (
                  <FormField key={f.key} label={`${f.label}${f.required ? '' : ' (optional)'}`} htmlFor={`spec_${f.key}`} error={err}>
                    {f.type === 'select' ? (
                      <select {...common}>
                        <option value="">Select</option>
                        {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input {...common} type={f.type} min={f.type === 'number' ? 0 : undefined} placeholder={f.placeholder || ''} />
                    )}
                  </FormField>
                );
              })}
            </div>
          </section>
        )}

        <section className="card space-y-5 p-6">
          <h2 className="text-lg font-bold">{values.category ? '4' : '3'}. Description</h2>
          <FormField label="Describe your listing" htmlFor="description" error={show('description')} hint={`${values.description.trim().length} characters · minimum 30`}>
            <textarea {...control('description')} rows={6} className={`input resize-y ${show('description') ? 'input-error' : ''}`} placeholder="Condition, what is included, nearby landmarks, terms for renters…" />
          </FormField>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-bold">{values.category ? '5' : '4'}. Photos</h2>
          <p className="mt-1 text-sm text-ink-500">Add up to {MAX_IMAGES} photos. The first one is your cover image.</p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" data-invalid={!!show('images')}>
            {images.map((src, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-100">
                <SmartImage src={src} alt={`Upload preview ${i + 1}`} className="h-full w-full object-cover" />
                {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-ink-900 px-2.5 py-0.5 text-[11px] font-bold text-white">Cover</span>}
                <button
                  type="button"
                  onClick={() => setImages((p) => p.filter((_, j) => j !== i))}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-red-600 shadow hover:bg-white"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {images.length < MAX_IMAGES && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={busy}
                className={`flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed text-sm font-semibold transition hover:border-brand-500 hover:bg-brand-50 ${
                  show('images') ? 'border-red-400 text-red-600' : 'border-ink-300 text-ink-500'
                }`}
              >
                {busy ? <Loader2 size={24} className="animate-spin" /> : <ImagePlus size={24} />}
                {busy ? 'Processing…' : 'Add photos'}
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
          {(imageError || show('images')) && (
            <p role="alert" className="mt-3 text-xs font-medium text-red-600">{imageError || show('images')}</p>
          )}
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={() => navigate(-1)} className="btn-outline btn-lg">Cancel</button>
          <button type="submit" disabled={submitting || busy} className="btn-primary btn-lg">
            {submitting ? <><Loader2 size={18} className="animate-spin" /> Publishing…</> : 'Publish listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
